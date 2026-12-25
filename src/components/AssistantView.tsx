import {Check, Copy, RotateCcw, Send, Trash2} from 'lucide-react';
import {type FormEvent, type ReactNode, useEffect, useRef, useState} from 'react';
import {STARTER_PROMPTS} from '../data/demoData';
import {SUBJECTS} from '../data/subjects';
import type {AssistantLanguage, ChatMessage} from '../types';

interface AssistantViewProps {
  messages: ChatMessage[];
  onSendMessage: (question: string, language: AssistantLanguage, subject: string) => Promise<void>;
  onClearChat: () => void;
  isLoading: boolean;
  error: string | null;
  onRetryLast: () => void;
  prefillQuestion: string | null;
  onConsumePrefill: () => void;
}

const LANGUAGE_OPTIONS: Array<{id: AssistantLanguage; label: string; placeholder: string}> = [
  {
    id: 'english',
    label: 'English',
    placeholder: 'Ask any computer question in English...',
  },
  {
    id: 'urdu',
    label: 'اردو (Urdu)',
    placeholder: 'کمپیوٹر سے متعلق اپنا سوال اردو میں لکھیں...',
  },
  {
    id: 'roman_urdu',
    label: 'Roman Urdu',
    placeholder: 'Apna sawal Roman Urdu mein poochhein...',
  },
];

function containsUrduScript(text: string): boolean {
  return /[\u0600-\u06FF]/.test(text);
}

function renderInlineFormatting(line: string): ReactNode[] {
  const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-blue-800"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function SafeMessageBody({text, isUser}: {text: string; isUser: boolean}) {
  if (isUser) {
    return <p className="whitespace-pre-wrap text-sm leading-relaxed">{text}</p>;
  }

  const lines = text.split('\n');
  const blocks: ReactNode[] = [];
  let bullets: string[] = [];

  const flushBullets = (keyPrefix: string) => {
    if (bullets.length === 0) return;
    blocks.push(
      <ul key={`${keyPrefix}-ul`} className="my-2 list-disc space-y-1.5 ps-5 text-sm text-slate-700">
        {bullets.map((item, i) => (
          <li key={i}>{renderInlineFormatting(item)}</li>
        ))}
      </ul>,
    );
    bullets = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();
    if (!line) {
      flushBullets(`line-${index}`);
      return;
    }

    if (/^[-*•]\s+/.test(line)) {
      bullets.push(line.replace(/^[-*•]\s+/, ''));
      return;
    }

    if (/^\d+\.\s+/.test(line)) {
      bullets.push(line.replace(/^\d+\.\s+/, ''));
      return;
    }

    flushBullets(`line-${index}`);

    if (line.startsWith('### ') || line.startsWith('## ')) {
      const heading = line.replace(/^#{2,3}\s+/, '');
      blocks.push(
        <h4 key={`h-${index}`} className="mt-2.5 text-sm font-semibold text-blue-900">
          {heading}
        </h4>,
      );
      return;
    }

    blocks.push(
      <p key={`p-${index}`} className="text-sm leading-relaxed text-slate-700">
        {renderInlineFormatting(line)}
      </p>,
    );
  });

  flushBullets('end');
  return <div className="space-y-2">{blocks}</div>;
}

export function AssistantView({
  messages,
  onSendMessage,
  onClearChat,
  isLoading,
  error,
  onRetryLast,
  prefillQuestion,
  onConsumePrefill,
}: AssistantViewProps) {
  const [language, setLanguage] = useState<AssistantLanguage>('english');
  const [subject, setSubject] = useState<string>('All Subjects');
  const [input, setInput] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefillQuestion) {
      setInput(prefillQuestion);
      onConsumePrefill();
    }
  }, [prefillQuestion, onConsumePrefill]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({behavior: 'smooth'});
  }, [messages.length, isLoading]);

  const currentLang = LANGUAGE_OPTIONS.find((opt) => opt.id === language) || LANGUAGE_OPTIONS[0];
  const starters = STARTER_PROMPTS[language];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    setInput('');
    await onSendMessage(trimmed, language, subject);
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const languageLabel = (lang: AssistantLanguage) => {
    if (lang === 'urdu') return 'اردو';
    if (lang === 'roman_urdu') return 'Roman Urdu';
    return 'English';
  };

  return (
    <div className="flex flex-col gap-4 lg:h-[calc(100vh-5rem)]">
      {/* Header & Controls */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              AI Study Assistant
            </h1>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Simple explanations tailored for LAL Computer Institute students
            </p>
          </div>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={onClearChat}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 whitespace-nowrap"
            >
              <Trash2 className="h-4 w-4" />
              <span>Clear Chat</span>
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Language Segmented Control */}
          <div
            className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1 sm:inline-flex"
            role="group"
            aria-label="Response language"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = language === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLanguage(opt.id)}
                  className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap sm:text-sm ${
                    active
                      ? 'bg-gradient-to-r from-blue-700 to-violet-700 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Subject Context Select */}
          <div className="flex items-center gap-2">
            <label htmlFor="assistant-subject" className="text-xs font-medium text-slate-500 whitespace-nowrap">
              Subject
            </label>
            <select
              id="assistant-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="min-h-[44px] flex-1 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 focus:border-violet-600 focus:outline-none sm:flex-initial"
            >
              <option value="All Subjects">All Subjects</option>
              {SUBJECTS.map((sub) => (
                <option key={sub.id} value={sub.name}>
                  {sub.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white min-h-[420px]">
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-8 text-center">
              <div className="max-w-lg">
                <h2 className="text-lg font-semibold text-slate-900">
                  Ask your first question in {languageLabel(language)}
                </h2>
                <p className="mt-1.5 text-sm text-slate-500">
                  Get beginner-friendly answers for Computer Fundamentals, MS Word, Excel,
                  PowerPoint, and Graphic Designing.
                </p>
                <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {starters.map((prompt) => {
                    const isRtl = containsUrduScript(prompt);
                    return (
                      <button
                        key={prompt}
                        type="button"
                        dir={isRtl ? 'rtl' : 'ltr'}
                        onClick={() => onSendMessage(prompt, language, subject)}
                        className={`min-h-[52px] rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-900 ${
                          isRtl ? 'font-urdu text-right text-base' : 'text-left'
                        }`}
                      >
                        {prompt}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            messages.map((msg) => {
              const isUser = msg.role === 'user';
              const isRtl = msg.language === 'urdu' || containsUrduScript(msg.text);
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    dir={isRtl ? 'rtl' : 'ltr'}
                    className={`max-w-[92%] rounded-2xl px-4 py-3 sm:max-w-[80%] ${
                      isUser
                        ? 'bg-gradient-to-br from-blue-700 to-violet-700 text-white'
                        : 'border border-slate-200 bg-slate-50/70 text-slate-800'
                    } ${isRtl ? 'font-urdu text-base' : ''}`}
                  >
                    <SafeMessageBody text={msg.text} isUser={isUser} />
                    <div
                      dir="ltr"
                      className={`mt-2 flex items-center justify-between gap-4 border-t pt-2 text-[11px] ${
                        isUser
                          ? 'border-white/20 text-blue-100'
                          : 'border-slate-200/80 text-slate-500'
                      }`}
                    >
                      <span>
                        {languageLabel(msg.language)}
                        <span className="mx-1" aria-hidden="true">
                          ·
                        </span>
                        {msg.subject}
                        <span className="mx-1" aria-hidden="true">
                          ·
                        </span>
                        {msg.timestamp}
                      </span>
                      {!isUser && (
                        <button
                          type="button"
                          onClick={() => handleCopy(msg.id, msg.text)}
                          className="inline-flex min-h-[28px] items-center gap-1 font-medium text-blue-700 hover:text-violet-700 whitespace-nowrap"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}

          {isLoading && (
            <div className="flex justify-start">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                Preparing a simple explanation in {languageLabel(language)}...
              </div>
            </div>
          )}

          {error && (
            <div className="flex flex-col gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 sm:flex-row sm:items-center sm:justify-between">
              <span>{error}</span>
              <button
                type="button"
                onClick={onRetryLast}
                className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Retry</span>
              </button>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Composer */}
        <form
          onSubmit={handleSubmit}
          className="border-t border-slate-200 bg-slate-50/70 p-3 sm:p-4"
        >
          <div className="flex items-end gap-2">
            <label htmlFor="assistant-input" className="sr-only">
              Ask a study question
            </label>
            <textarea
              id="assistant-input"
              rows={1}
              dir={language === 'urdu' ? 'rtl' : 'ltr'}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  void handleSubmit(e);
                }
              }}
              placeholder={currentLang.placeholder}
              className={`min-h-[48px] max-h-32 flex-1 resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-600 focus:outline-none ${
                language === 'urdu' ? 'font-urdu text-right' : ''
              }`}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send question"
              className="inline-flex h-[48px] min-w-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-violet-700 px-4 text-sm font-semibold text-white shadow-xs transition-opacity hover:opacity-95 disabled:opacity-45 whitespace-nowrap"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
