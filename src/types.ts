export type NavSection = 'dashboard' | 'assistant' | 'notes' | 'quiz' | 'timetable';

export type SubjectId =
  | 'computer-fundamentals'
  | 'ms-word'
  | 'excel'
  | 'powerpoint'
  | 'graphic-designing';

export type AssistantLanguage = 'english' | 'urdu' | 'roman_urdu';

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  shortName: string;
  code: string;
  description: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
}

export interface NoteSection {
  heading: string;
  body: string;
  bullets?: string[];
  codeOrFormula?: string;
}

export interface StudyNote {
  id: string;
  subjectId: SubjectId;
  chapter: string;
  title: string;
  summary: string;
  readTime: string;
  sections: NoteSection[];
  shortcuts?: Array<{keys: string; action: string}>;
  examTip: string;
}

export interface QuizQuestion {
  id: string;
  subjectId: SubjectId;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface QuizResult {
  id: string;
  subjectId: SubjectId;
  score: number;
  total: number;
  completedAt: string;
}

export interface StudyTask {
  id: string;
  subject: string;
  time: string;
  duration: string;
  title: string;
  day: 'Today' | 'Daily' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  completed: boolean;
}

export interface StudentProfile {
  name: string;
  rollNumber: string;
  program: string;
  batch: string;
  campus: string;
  avatarUrl: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  language: AssistantLanguage;
  subject: string;
  timestamp: string;
}
