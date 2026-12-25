import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {GoogleGenAI} from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {headers: {'User-Agent': 'aistudio-build'}},
});

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

const VALID_LANGUAGES = new Set(['english', 'urdu', 'roman_urdu']);

function buildSystemInstruction(language: string, subject: string): string {
  const languageDirective =
    language === 'urdu'
      ? 'Respond strictly in clear, natural, easy-to-read Urdu script (اردو). Keep technical terms like RAM, CPU, Ctrl+C, SUM(), or Photoshop in English inside parentheses when helpful.'
      : language === 'roman_urdu'
        ? 'Respond strictly in simple, friendly Roman Urdu (Urdu written in English letters, as commonly spoken in Sindh and Pakistan, e.g., "Assalam-o-Alaikum! RAM ek temporary memory hoti hai..."). Keep keyboard shortcuts and Excel formulas exact.'
        : 'Respond strictly in simple, beginner-friendly English suitable for computer institute students.';

  const subjectContext =
    subject && subject !== 'All Subjects'
      ? `The student is currently studying "${subject}". Connect your explanation to practical lab exercises in that subject when relevant.`
      : 'The student studies Computer Fundamentals, MS Word, MS Excel, MS PowerPoint, and Graphic Designing.';

  return [
    'You are the AI Study Assistant for "LAL AI Smart Education" at LAL Computer Institute, Nawabshah.',
    'Help students understand computer concepts, MS Office shortcuts, Excel formulas, PowerPoint tips, and Graphic Designing easily.',
    languageDirective,
    subjectContext,
    'Keep explanations concise and well-structured for mobile reading: start with a clear 1–2 sentence definition, then 2–4 short bullet points or steps, and end with one quick practical tip or example.',
    'Avoid unnecessary jargon. Do not include markdown tables or overly long walls of text. Do not claim to be any other brand or platform.',
  ].join('\n');
}

function buildConversationInput(
  question: string,
  history: ChatMessageInput[],
): Array<{type: 'user_input' | 'model_output'; content: Array<{type: 'text'; text: string}>}> {
  const recentHistory = history.slice(-6);
  const steps: Array<{
    type: 'user_input' | 'model_output';
    content: Array<{type: 'text'; text: string}>;
  }> = [];

  for (const item of recentHistory) {
    if (!item || typeof item.text !== 'string' || !item.text.trim()) {
      continue;
    }
    const trimmed = item.text.trim().slice(0, 2500);
    if (item.role === 'user') {
      steps.push({
        type: 'user_input',
        content: [{type: 'text', text: trimmed}],
      });
    } else if (item.role === 'assistant') {
      steps.push({
        type: 'model_output',
        content: [{type: 'text', text: trimmed}],
      });
    }
  }

  steps.push({
    type: 'user_input',
    content: [{type: 'text', text: question}],
  });

  return steps;
}

async function createApp() {
  const app = express();
  app.use(express.json({limit: '1mb'}));

  app.get('/api/health', (_req, res) => {
    res.json({status: 'ok'});
  });

  app.post('/api/assistant/ask', async (req, res) => {
    const rawQuestion = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
    const rawLanguage =
      typeof req.body?.language === 'string' ? req.body.language.toLowerCase() : 'english';
    const rawSubject =
      typeof req.body?.subject === 'string' ? req.body.subject.trim().slice(0, 80) : 'All Subjects';
    const rawHistory = Array.isArray(req.body?.history) ? (req.body.history as ChatMessageInput[]) : [];

    if (!rawQuestion) {
      res.status(400).json({error: 'Please enter a study question first.'});
      return;
    }

    if (rawQuestion.length > 1200) {
      res.status(400).json({error: 'Question is too long. Please keep it under 1,200 characters.'});
      return;
    }

    const language = VALID_LANGUAGES.has(rawLanguage) ? rawLanguage : 'english';

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error:
          'The AI Study Assistant is not configured yet. Please check that GEMINI_API_KEY is set in Settings > Secrets.',
      });
      return;
    }

    try {
      const systemInstruction = buildSystemInstruction(language, rawSubject);
      const inputPayload =
        rawHistory.length > 0 ? buildConversationInput(rawQuestion, rawHistory) : rawQuestion;

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: inputPayload,
        system_instruction: systemInstruction,
        generation_config: {thinking_level: 'low'},
        store: false,
      });

      const answer = interaction.output_text?.trim();
      if (!answer) {
        res.status(502).json({
          error: 'Could not generate an answer right now. Please try rephrasing your question.',
        });
        return;
      }

      res.json({answer, language, subject: rawSubject});
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error('Gemini assistant error:', message);

      if (message.includes('API_KEY_INVALID') || message.includes('400')) {
        res.status(400).json({
          error:
            'Unable to reach the AI assistant with the current key. Please verify GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      if (message.includes('PERMISSION_DENIED') || message.includes('403')) {
        res.status(403).json({
          error:
            'Access to the AI model was denied. Please check your key in Settings > Secrets.',
        });
        return;
      }

      if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
        res.status(429).json({
          error:
            'The AI assistant is temporarily busy due to quota limits. Please wait a moment and try again.',
        });
        return;
      }

      res.status(500).json({
        error: 'Something went wrong while answering your question. Please try again.',
      });
    }
  });

  if (isProduction) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  } else {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LAL AI Smart Education server running on http://localhost:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
