import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  MessageSquareText,
  PencilLine,
  RotateCcw,
} from 'lucide-react';
import {useState} from 'react';
import {HERO_BANNER_URL, SUBJECT_MAP} from '../data/subjects';
import type {NavSection, QuizResult, StudentProfile, StudyTask, SubjectId} from '../types';
import {InstituteLogo} from './InstituteLogo';

interface DashboardViewProps {
  profile: StudentProfile;
  quizResults: QuizResult[];
  tasks: StudyTask[];
  readNoteIds: string[];
  totalNotes: number;
  onNavigate: (section: NavSection) => void;
  onToggleTask: (taskId: string) => void;
  onRetakeQuiz: (subjectId: SubjectId) => void;
  onOpenEditProfile: () => void;
}

function formatTime12Hour(time24: string): string {
  const parts = time24.split(':');
  if (parts.length !== 2) return time24;
  const hourNum = Number(parts[0]);
  const minutes = parts[1];
  if (Number.isNaN(hourNum)) return time24;
  const period = hourNum >= 12 ? 'PM' : 'AM';
  const hour12 = hourNum % 12 === 0 ? 12 : hourNum % 12;
  return `${hour12}:${minutes} ${period}`;
}

export function DashboardView({
  profile,
  quizResults,
  tasks,
  readNoteIds,
  totalNotes,
  onNavigate,
  onToggleTask,
  onRetakeQuiz,
  onOpenEditProfile,
}: DashboardViewProps) {
  const [heroFailed, setHeroFailed] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const todayTasks = tasks.filter((t) => t.day === 'Today' || t.day === 'Daily');
  const completedTodayCount = todayTasks.filter((t) => t.completed).length;

  const averagePercent =
    quizResults.length > 0
      ? Math.round(
          (quizResults.reduce((sum, item) => sum + item.score / item.total, 0) /
            quizResults.length) *
            100,
        )
      : 0;

  const recentScores = quizResults.slice(0, 5);
  const studentInitials = profile.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() || '')
    .join('');

  return (
    <div className="space-y-6">
      {/* Institute Identity Header shown prominently at the top of the home screen */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3.5 min-w-0">
          <InstituteLogo size="lg" />
          <div className="min-w-0">
            <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl truncate">
              LAL AI Smart Education
            </h1>
            <p className="text-xs font-medium text-blue-700 sm:text-sm truncate">
              LAL Computer Institute, Nawabshah
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenEditProfile}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 whitespace-nowrap"
        >
          <PencilLine className="h-4 w-4" />
          <span>Edit Profile</span>
        </button>
      </div>

      {/* Student Welcome Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-800 via-indigo-800 to-violet-800 text-white shadow-sm">
        {!heroFailed && (
          <img
            src={HERO_BANNER_URL}
            alt="LAL Computer Institute Nawabshah digital lab"
            referrerPolicy="no-referrer"
            onError={() => setHeroFailed(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
        )}
        <div className="relative bg-gradient-to-r from-blue-950/90 via-indigo-900/80 to-violet-900/75 px-5 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4 min-w-0">
              {avatarFailed ? (
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-white/40 bg-white/15 text-xl font-bold text-white">
                  {studentInitials || 'ST'}
                </div>
              ) : (
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarFailed(true)}
                  className="h-16 w-16 shrink-0 rounded-2xl border-2 border-white/50 object-cover shadow-md sm:h-20 sm:w-20"
                />
              )}
              <div className="min-w-0">
                <p className="text-xs font-medium text-blue-100 sm:text-sm">
                  Assalam-o-Alaikum, Welcome back
                </p>
                <h2 className="mt-0.5 text-2xl font-bold tracking-tight text-white sm:text-3xl truncate">
                  {profile.name}
                </h2>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-blue-100/90 sm:text-sm">
                  <span>{profile.program}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{profile.rollNumber}</span>
                  <span aria-hidden="true" className="hidden sm:inline">
                    ·
                  </span>
                  <span className="hidden sm:inline">{profile.batch}</span>
                </div>
              </div>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('assistant')}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-blue-800 shadow-sm transition-colors hover:bg-blue-50 active:scale-[0.98] sm:w-auto whitespace-nowrap"
              >
                <MessageSquareText className="h-4 w-4 text-violet-700" />
                <span>Ask AI Assistant</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics Row */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" aria-label="Study summary">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500">Average Quiz Score</p>
          <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-blue-700 tabular-nums sm:text-3xl">
            {quizResults.length > 0 ? `${averagePercent}%` : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {quizResults.length > 0 ? `Across ${quizResults.length} attempts` : 'Take your first quiz'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500">Today&apos;s Tasks</p>
          <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-violet-700 tabular-nums sm:text-3xl">
            {completedTodayCount}/{todayTasks.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {todayTasks.length === 0
              ? 'No tasks scheduled'
              : completedTodayCount === todayTasks.length
                ? 'All tasks done'
                : `${todayTasks.length - completedTodayCount} remaining today`}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500">Notes Completed</p>
          <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
            {readNoteIds.length}/{totalNotes}
          </p>
          <p className="mt-1 text-xs text-slate-500">5 core IT subjects</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500">Campus Program</p>
          <p className="mt-2 text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
            DIT Track
          </p>
          <p className="mt-1 text-xs text-slate-500">Nawabshah Campus</p>
        </div>
      </section>

      {/* Main Two-Column Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Today's Study Tasks */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-base font-semibold text-slate-900 sm:text-lg">
                Today&apos;s Study Tasks
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Tap a task to mark it complete
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('timetable')}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-blue-700 transition-colors hover:text-violet-700 whitespace-nowrap"
            >
              <span>Full Timetable</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {todayTasks.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm text-slate-600">No study tasks scheduled for today.</p>
              <button
                type="button"
                onClick={() => onNavigate('timetable')}
                className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
              >
                Add a Task
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {todayTasks.map((task) => (
                <li key={task.id}>
                  <button
                    type="button"
                    onClick={() => onToggleTask(task.id)}
                    className="flex min-h-[60px] w-full items-start gap-3.5 py-3.5 text-left transition-colors hover:bg-slate-50/80 rounded-xl px-2 -mx-2"
                  >
                    <span className="mt-0.5 shrink-0" aria-hidden="true">
                      {task.completed ? (
                        <CheckCircle2 className="h-5 w-5 text-violet-700" />
                      ) : (
                        <Circle className="h-5 w-5 text-slate-300" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block text-sm font-medium ${
                          task.completed ? 'text-slate-400 line-through' : 'text-slate-900'
                        }`}
                      >
                        {task.title}
                      </span>
                      <span className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                        <span className={task.completed ? 'text-slate-400' : 'text-blue-700 font-medium'}>
                          {task.subject}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{formatTime12Hour(task.time)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{task.duration}</span>
                        {task.completed && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-violet-700">Completed</span>
                          </>
                        )}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Recent Quiz Scores */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-base font-semibold text-slate-900 sm:text-lg">
                Recent Quiz Scores
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Latest 10-question practice results
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-violet-700 transition-colors hover:text-blue-700 whitespace-nowrap"
            >
              <span>All Quizzes</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {recentScores.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm text-slate-600">You have not taken a quiz yet.</p>
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-violet-700 px-4 py-2 text-sm font-medium text-white hover:bg-violet-800"
              >
                Start MCQ Quiz
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {recentScores.map((result) => {
                const subject = SUBJECT_MAP[result.subjectId];
                const pct = Math.round((result.score / result.total) * 100);
                const gradeLabel = pct >= 80 ? 'Strong' : pct >= 60 ? 'Good' : 'Review';
                return (
                  <li
                    key={result.id}
                    className="flex min-h-[60px] items-center justify-between gap-3 py-3.5"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">
                        {subject ? subject.name : result.subjectId}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {result.completedAt}
                        <span className="mx-1.5" aria-hidden="true">
                          ·
                        </span>
                        <span className={pct >= 80 ? 'text-blue-700 font-medium' : pct >= 60 ? 'text-violet-700 font-medium' : 'text-amber-700 font-medium'}>
                          {gradeLabel}
                        </span>
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                        {result.score}/{result.total}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRetakeQuiz(result.subjectId)}
                        title={`Retake ${subject?.name || 'quiz'}`}
                        aria-label={`Retake ${subject?.name || 'quiz'}`}
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      {/* Quick Study Shortcuts */}
      <section aria-label="Study sections">
        <h3 className="mb-3 text-base font-semibold text-slate-900">Explore Learning Tools</h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              section: 'assistant' as NavSection,
              title: 'AI Study Assistant',
              desc: 'Ask in English, Urdu, or Roman Urdu',
              icon: MessageSquareText,
              iconClass: 'bg-violet-50 text-violet-700',
            },
            {
              section: 'notes' as NavSection,
              title: 'Digital Notes',
              desc: '5 subjects with shortcuts & exam tips',
              icon: BookOpen,
              iconClass: 'bg-blue-50 text-blue-700',
            },
            {
              section: 'quiz' as NavSection,
              title: 'MCQ Quiz',
              desc: '10 questions per subject with answers',
              icon: ClipboardCheck,
              iconClass: 'bg-indigo-50 text-indigo-700',
            },
            {
              section: 'timetable' as NavSection,
              title: 'Study Timetable',
              desc: 'Plan daily tasks and track progress',
              icon: CalendarClock,
              iconClass: 'bg-sky-50 text-sky-700',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.section}
                type="button"
                onClick={() => onNavigate(item.section)}
                className="flex min-h-[76px] items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-blue-300 hover:bg-blue-50/40 active:scale-[0.99]"
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.iconClass}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-slate-900">{item.title}</span>
                  <span className="mt-0.5 block text-xs text-slate-500">{item.desc}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
