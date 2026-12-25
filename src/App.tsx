/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  BookOpen,
  CalendarClock,
  ClipboardCheck,
  Home,
  MessageSquareText,
} from 'lucide-react';
import {useCallback, useEffect, useState} from 'react';
import {AssistantView} from './components/AssistantView';
import {DashboardView} from './components/DashboardView';
import {EditProfileModal} from './components/EditProfileModal';
import {InstituteLogo} from './components/InstituteLogo';
import {NotesView} from './components/NotesView';
import {QuizView} from './components/QuizView';
import {TimetableView} from './components/TimetableView';
import {DEFAULT_PROFILE, DEFAULT_QUIZ_RESULTS, DEFAULT_TASKS} from './data/demoData';
import {SAMPLE_NOTES} from './data/notes';
import {STORAGE_KEYS, readStorage, writeStorage} from './lib/storage';
import type {
  AssistantLanguage,
  ChatMessage,
  NavSection,
  QuizResult,
  StudentProfile,
  StudyTask,
  SubjectId,
} from './types';

const NAV_ITEMS: Array<{
  id: NavSection;
  label: string;
  mobileLabel: string;
  icon: typeof Home;
}> = [
  {id: 'dashboard', label: 'Dashboard', mobileLabel: 'Home', icon: Home},
  {id: 'assistant', label: 'AI Assistant', mobileLabel: 'AI Help', icon: MessageSquareText},
  {id: 'notes', label: 'Digital Notes', mobileLabel: 'Notes', icon: BookOpen},
  {id: 'quiz', label: 'MCQ Quiz', mobileLabel: 'Quiz', icon: ClipboardCheck},
  {id: 'timetable', label: 'Study Timetable', mobileLabel: 'Schedule', icon: CalendarClock},
];

function formatShortTime(date: Date): string {
  return date.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
}

function formatShortDate(date: Date): string {
  return date.toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'});
}

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [profile, setProfile] = useState<StudentProfile>(() =>
    readStorage(STORAGE_KEYS.profile, DEFAULT_PROFILE),
  );
  const [quizResults, setQuizResults] = useState<QuizResult[]>(() =>
    readStorage(STORAGE_KEYS.quizResults, DEFAULT_QUIZ_RESULTS),
  );
  const [tasks, setTasks] = useState<StudyTask[]>(() =>
    readStorage(STORAGE_KEYS.tasks, DEFAULT_TASKS),
  );
  const [readNoteIds, setReadNoteIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.readNotes, ['cf-1', 'ex-1']),
  );
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() =>
    readStorage(STORAGE_KEYS.chatMessages, []),
  );

  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [lastAttempt, setLastAttempt] = useState<{
    question: string;
    language: AssistantLanguage;
    subject: string;
  } | null>(null);
  const [prefillQuestion, setPrefillQuestion] = useState<string | null>(null);
  const [pendingQuizSubject, setPendingQuizSubject] = useState<SubjectId | null>(null);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.profile, profile);
  }, [profile]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.quizResults, quizResults);
  }, [quizResults]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.tasks, tasks);
  }, [tasks]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.readNotes, readNoteIds);
  }, [readNoteIds]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.chatMessages, chatMessages);
  }, [chatMessages]);

  const navigateTo = useCallback((section: NavSection) => {
    setActiveSection(section);
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const handleToggleTask = useCallback((taskId: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === taskId ? {...task, completed: !task.completed} : task)),
    );
  }, []);

  const handleAddTask = useCallback((newTask: Omit<StudyTask, 'id' | 'completed'>) => {
    const task: StudyTask = {
      ...newTask,
      id: `task-${Date.now()}`,
      completed: false,
    };
    setTasks((prev) => [task, ...prev]);
  }, []);

  const handleDeleteTask = useCallback((taskId: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  }, []);

  const handleToggleReadNote = useCallback((noteId: string) => {
    setReadNoteIds((prev) =>
      prev.includes(noteId) ? prev.filter((id) => id !== noteId) : [...prev, noteId],
    );
  }, []);

  const handleCompleteQuiz = useCallback((subjectId: SubjectId, score: number, total: number) => {
    const result: QuizResult = {
      id: `qr-${Date.now()}`,
      subjectId,
      score,
      total,
      completedAt: formatShortDate(new Date()),
    };
    setQuizResults((prev) => [result, ...prev]);
  }, []);

  const handleStartSubjectQuiz = useCallback(
    (subjectId: SubjectId) => {
      setPendingQuizSubject(subjectId);
      navigateTo('quiz');
    },
    [navigateTo],
  );

  const handleAskAiTopic = useCallback(
    (question: string) => {
      setPrefillQuestion(question);
      navigateTo('assistant');
    },
    [navigateTo],
  );

  const callAssistantApi = useCallback(
    async (
      question: string,
      language: AssistantLanguage,
      subject: string,
      historySnapshot: ChatMessage[],
    ) => {
      setIsAiLoading(true);
      setAiError(null);
      setLastAttempt({question, language, subject});

      try {
        const response = await fetch('/api/assistant/ask', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            question,
            language,
            subject,
            history: historySnapshot.slice(-6).map((m) => ({role: m.role, text: m.text})),
          }),
        });

        const data = (await response.json()) as {answer?: string; error?: string};

        if (!response.ok || !data.answer) {
          throw new Error(data.error || 'Could not get a response from the AI assistant.');
        }

        const aiMessage: ChatMessage = {
          id: `msg-ai-${Date.now()}`,
          role: 'assistant',
          text: data.answer,
          language,
          subject,
          timestamp: formatShortTime(new Date()),
        };
        setChatMessages((prev) => [...prev, aiMessage]);
      } catch (err) {
        setAiError(
          err instanceof Error
            ? err.message
            : 'Connection error. Please check your internet and try again.',
        );
      } finally {
        setIsAiLoading(false);
      }
    },
    [],
  );

  const handleSendMessage = useCallback(
    async (question: string, language: AssistantLanguage, subject: string) => {
      const userMessage: ChatMessage = {
        id: `msg-user-${Date.now()}`,
        role: 'user',
        text: question,
        language,
        subject,
        timestamp: formatShortTime(new Date()),
      };
      const updatedHistory = [...chatMessages, userMessage];
      setChatMessages(updatedHistory);
      await callAssistantApi(question, language, subject, chatMessages);
    },
    [chatMessages, callAssistantApi],
  );

  const handleRetryLast = useCallback(() => {
    if (!lastAttempt || isAiLoading) return;
    void callAssistantApi(
      lastAttempt.question,
      lastAttempt.language,
      lastAttempt.subject,
      chatMessages,
    );
  }, [lastAttempt, isAiLoading, callAssistantApi, chatMessages]);

  const handleClearChat = useCallback(() => {
    setChatMessages([]);
    setAiError(null);
    setLastAttempt(null);
  }, []);

  const handleSaveProfile = useCallback((updated: Partial<StudentProfile>) => {
    setProfile((prev) => ({...prev, ...updated}));
  }, []);

  const handleResetDemo = useCallback(() => {
    setProfile(DEFAULT_PROFILE);
    setQuizResults(DEFAULT_QUIZ_RESULTS);
    setTasks(DEFAULT_TASKS);
    setReadNoteIds(['cf-1', 'ex-1']);
    setChatMessages([]);
    setAiError(null);
    setLastAttempt(null);
  }, []);

  const currentNav = NAV_ITEMS.find((n) => n.id === activeSection) || NAV_ITEMS[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-slate-200 lg:bg-white">
        <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5">
          <InstituteLogo size="md" />
          <div className="min-w-0">
            <p className="text-sm font-bold leading-tight text-slate-900 truncate">
              LAL AI Education
            </p>
            <p className="mt-0.5 text-xs text-blue-700 truncate">Nawabshah</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`flex min-h-[46px] w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-gradient-to-r from-blue-700 to-violet-700 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 p-4">
          <button
            type="button"
            onClick={() => setIsEditProfileOpen(true)}
            className="flex min-h-[52px] w-full items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-left transition-colors hover:border-blue-200 hover:bg-blue-50/50"
          >
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              referrerPolicy="no-referrer"
              className="h-9 w-9 shrink-0 rounded-lg object-cover"
            />
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-slate-900 truncate">
                {profile.name}
              </span>
              <span className="block font-mono text-[11px] text-slate-500 truncate">
                {profile.rollNumber}
              </span>
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile Compact Sticky Header (52px) */}
      <header className="sticky top-0 z-30 flex h-[52px] items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={() => navigateTo('dashboard')}
          className="flex items-center gap-2.5 min-w-0"
        >
          <InstituteLogo size="sm" />
          <span className="text-sm font-bold tracking-tight text-slate-900 truncate">
            {activeSection === 'dashboard' ? 'LAL AI Smart Education' : currentNav.label}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setIsEditProfileOpen(true)}
          aria-label="Open student profile"
          className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200"
        >
          <img
            src={profile.avatarUrl}
            alt={profile.name}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </button>
      </header>

      {/* Main Content */}
      <main className="lg:pl-64">
        <div className="mx-auto max-w-6xl px-4 pb-24 pt-4 sm:px-6 sm:pt-6 lg:px-8 lg:pb-10">
          {activeSection === 'dashboard' && (
            <DashboardView
              profile={profile}
              quizResults={quizResults}
              tasks={tasks}
              readNoteIds={readNoteIds}
              totalNotes={SAMPLE_NOTES.length}
              onNavigate={navigateTo}
              onToggleTask={handleToggleTask}
              onRetakeQuiz={handleStartSubjectQuiz}
              onOpenEditProfile={() => setIsEditProfileOpen(true)}
            />
          )}

          {activeSection === 'assistant' && (
            <AssistantView
              messages={chatMessages}
              onSendMessage={handleSendMessage}
              onClearChat={handleClearChat}
              isLoading={isAiLoading}
              error={aiError}
              onRetryLast={handleRetryLast}
              prefillQuestion={prefillQuestion}
              onConsumePrefill={() => setPrefillQuestion(null)}
            />
          )}

          {activeSection === 'notes' && (
            <NotesView
              readNoteIds={readNoteIds}
              onToggleReadNote={handleToggleReadNote}
              onAskAiTopic={handleAskAiTopic}
              onStartSubjectQuiz={handleStartSubjectQuiz}
            />
          )}

          {activeSection === 'quiz' && (
            <QuizView
              quizResults={quizResults}
              initialSubjectId={pendingQuizSubject}
              onConsumeInitialSubject={() => setPendingQuizSubject(null)}
              onCompleteQuiz={handleCompleteQuiz}
              onAskAiMistakes={handleAskAiTopic}
            />
          )}

          {activeSection === 'timetable' && (
            <TimetableView
              tasks={tasks}
              onAddTask={handleAddTask}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
            />
          )}
        </div>
      </main>

      {/* Mobile Fixed Bottom Navigation (60px, total sticky 112px <= 15% cap) */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 grid h-[60px] grid-cols-5 items-center border-t border-slate-200 bg-white/95 backdrop-blur-md pb-safe lg:hidden"
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigateTo(item.id)}
              className={`flex h-full flex-col items-center justify-center gap-0.5 transition-colors ${
                active ? 'text-violet-700' : 'text-slate-500 hover:text-blue-700'
              }`}
            >
              <Icon className={`h-5 w-5 ${active ? 'stroke-[2.25]' : 'stroke-[1.75]'}`} />
              <span className={`text-[10px] leading-tight whitespace-nowrap ${active ? 'font-bold' : 'font-medium'}`}>
                {item.mobileLabel}
              </span>
            </button>
          );
        })}
      </nav>

      {isEditProfileOpen && (
        <EditProfileModal
          profile={profile}
          onSave={handleSaveProfile}
          onResetDemo={handleResetDemo}
          onClose={() => setIsEditProfileOpen(false)}
        />
      )}
    </div>
  );
}
