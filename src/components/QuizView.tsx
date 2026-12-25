import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageSquareText,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {QUIZ_QUESTIONS} from '../data/quizzes';
import {SUBJECTS, SUBJECT_MAP} from '../data/subjects';
import type {QuizQuestion, QuizResult, SubjectId} from '../types';

interface QuizViewProps {
  quizResults: QuizResult[];
  initialSubjectId: SubjectId | null;
  onConsumeInitialSubject: () => void;
  onCompleteQuiz: (subjectId: SubjectId, score: number, total: number) => void;
  onAskAiMistakes: (prompt: string) => void;
}

interface AnsweredEntry {
  question: QuizQuestion;
  selectedIndex: number;
  isCorrect: boolean;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function QuizView({
  quizResults,
  initialSubjectId,
  onConsumeInitialSubject,
  onCompleteQuiz,
  onAskAiMistakes,
}: QuizViewProps) {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<AnsweredEntry[]>([]);
  const [finished, setFinished] = useState(false);

  const startSubjectQuiz = (subjectId: SubjectId) => {
    setSelectedSubject(subjectId);
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setFinished(false);
  };

  useEffect(() => {
    if (initialSubjectId) {
      startSubjectQuiz(initialSubjectId);
      onConsumeInitialSubject();
    }
  }, [initialSubjectId, onConsumeInitialSubject]);

  const subjectQuestions = useMemo(() => {
    if (!selectedSubject) return [];
    return QUIZ_QUESTIONS.filter((q) => q.subjectId === selectedSubject).slice(0, 10);
  }, [selectedSubject]);

  const bestScoreBySubject = useMemo(() => {
    const map: Partial<Record<SubjectId, {best: number; attempts: number}>> = {};
    for (const r of quizResults) {
      const existing = map[r.subjectId];
      if (!existing) {
        map[r.subjectId] = {best: r.score, attempts: 1};
      } else {
        map[r.subjectId] = {
          best: Math.max(existing.best, r.score),
          attempts: existing.attempts + 1,
        };
      }
    }
    return map;
  }, [quizResults]);

  const handleSelectOption = (optionIndex: number) => {
    if (selectedOption !== null || !selectedSubject) return;
    const currentQ = subjectQuestions[currentIndex];
    if (!currentQ) return;
    setSelectedOption(optionIndex);
    setAnswers((prev) => [
      ...prev,
      {
        question: currentQ,
        selectedIndex: optionIndex,
        isCorrect: optionIndex === currentQ.correctIndex,
      },
    ]);
  };

  const handleNext = () => {
    if (selectedOption === null || !selectedSubject) return;
    if (currentIndex + 1 < subjectQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      const finalScore = answers.filter((a) => a.isCorrect).length;
      setFinished(true);
      onCompleteQuiz(selectedSubject, finalScore, subjectQuestions.length);
    }
  };

  // Subject Picker Screen
  if (!selectedSubject) {
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            MCQ Practice Quiz
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Choose a subject below. Each quiz has 10 questions and shows the correct answer right after you respond.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SUBJECTS.map((sub) => {
            const stats = bestScoreBySubject[sub.id];
            return (
              <div
                key={sub.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-violet-300"
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono font-medium text-blue-700">{sub.code}</span>
                  <span>10 Questions</span>
                </div>
                <h2 className="mt-2 text-lg font-semibold text-slate-900">{sub.name}</h2>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {sub.description}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs text-slate-500">
                  <span className="tabular-nums">
                    {stats ? `Best: ${stats.best}/10 · ${stats.attempts} tries` : 'Not attempted yet'}
                  </span>
                  <button
                    type="button"
                    onClick={() => startSubjectQuiz(sub.id)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-700 to-violet-700 px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95 whitespace-nowrap"
                  >
                    <span>Start Quiz</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const subject = SUBJECT_MAP[selectedSubject];

  // Final Score Summary Screen
  if (finished) {
    const score = answers.filter((a) => a.isCorrect).length;
    const total = subjectQuestions.length;
    const percentage = Math.round((score / total) * 100);
    const verdict =
      percentage >= 80
        ? 'Excellent work! You are well prepared.'
        : percentage >= 60
          ? 'Good effort! Review the missed questions to hit 10/10.'
          : 'Keep practicing! Open Digital Notes or ask the AI Assistant for help.';
    const wrongEntries = answers.filter((a) => !a.isCorrect);

    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center sm:p-8">
          <p className="text-xs font-semibold text-blue-700">{subject.name} · Quiz Complete</p>
          <p className="mt-3 font-mono text-5xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-6xl">
            {score}
            <span className="text-2xl font-medium text-slate-400">/{total}</span>
          </p>
          <p className="mt-2 text-base font-semibold text-violet-700 tabular-nums">
            {percentage}% Score
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">{verdict}</p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => startSubjectQuiz(selectedSubject)}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-violet-700 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Try Again</span>
            </button>

            {wrongEntries.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  const topics = wrongEntries
                    .slice(0, 3)
                    .map((w, i) => `${i + 1}) ${w.question.question}`)
                    .join(' ');
                  onAskAiMistakes(
                    `Please explain these ${subject.name} quiz questions simply with the right answers: ${topics}`,
                  );
                }}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-semibold text-violet-800 hover:bg-violet-100"
              >
                <MessageSquareText className="h-4 w-4" />
                <span>Ask AI to Explain Mistakes</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setSelectedSubject(null)}
              className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Choose Another Subject
            </button>
          </div>
        </div>

        {/* Full Answer Review */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="text-base font-semibold text-slate-900">Question Review</h2>
          <ul className="mt-4 divide-y divide-slate-100">
            {answers.map((entry, idx) => (
              <li key={entry.question.id} className="py-4">
                <div className="flex items-start gap-3">
                  {entry.isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  )}
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-sm font-semibold text-slate-900">
                      {idx + 1}. {entry.question.question}
                    </p>
                    <p className="text-xs text-slate-600">
                      Your answer:{' '}
                      <span
                        className={
                          entry.isCorrect
                            ? 'font-semibold text-emerald-700'
                            : 'font-semibold text-red-700'
                        }
                      >
                        {entry.question.options[entry.selectedIndex]}
                      </span>
                    </p>
                    {!entry.isCorrect && (
                      <p className="text-xs text-slate-600">
                        Correct answer:{' '}
                        <span className="font-semibold text-emerald-700">
                          {entry.question.options[entry.question.correctIndex]}
                        </span>
                      </p>
                    )}
                    <p className="text-xs text-slate-500">{entry.question.explanation}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  // Active Question Screen
  const currentQ = subjectQuestions[currentIndex];
  const progressPct = Math.round(((currentIndex + (selectedOption !== null ? 1 : 0)) / subjectQuestions.length) * 100);
  const answeredCorrectly = selectedOption === currentQ.correctIndex;
  const runningScore = answers.filter((a) => a.isCorrect).length;

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setSelectedSubject(null)}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Subjects</span>
        </button>

        <div className="text-right text-xs text-slate-500">
          <span className="font-semibold text-blue-700">{subject.name}</span>
          <span className="mx-1.5" aria-hidden="true">
            ·
          </span>
          <span className="font-mono font-semibold text-slate-900 tabular-nums">
            Score: {runningScore}/{answers.length}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
        <div className="flex items-center justify-between text-xs font-medium text-slate-500">
          <span className="tabular-nums">
            Question {currentIndex + 1} of {subjectQuestions.length}
          </span>
          <span className="font-mono tabular-nums">{progressPct}%</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-violet-600 transition-all duration-300"
            style={{width: `${progressPct}%`}}
          />
        </div>

        <h2 className="mt-6 text-lg font-bold leading-snug text-slate-900 sm:text-xl">
          {currentQ.question}
        </h2>

        <div className="mt-5 space-y-3">
          {currentQ.options.map((option, optIdx) => {
            const isSelected = selectedOption === optIdx;
            const isCorrect = optIdx === currentQ.correctIndex;
            const revealed = selectedOption !== null;

            let optionClasses =
              'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40';
            if (revealed) {
              if (isCorrect) {
                optionClasses = 'border-emerald-500 bg-emerald-50 text-emerald-950';
              } else if (isSelected && !isCorrect) {
                optionClasses = 'border-red-400 bg-red-50 text-red-950';
              } else {
                optionClasses = 'border-slate-200 bg-slate-50/60 text-slate-500';
              }
            }

            return (
              <button
                key={optIdx}
                type="button"
                disabled={revealed}
                onClick={() => handleSelectOption(optIdx)}
                className={`flex min-h-[54px] w-full items-center gap-3.5 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors sm:text-[15px] ${optionClasses}`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold ${
                    revealed && isCorrect
                      ? 'bg-emerald-600 text-white'
                      : revealed && isSelected && !isCorrect
                        ? 'bg-red-600 text-white'
                        : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {OPTION_LETTERS[optIdx]}
                </span>
                <span className="flex-1">{option}</span>
                {revealed && isCorrect && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-label="Correct" />
                )}
                {revealed && isSelected && !isCorrect && (
                  <XCircle className="h-5 w-5 shrink-0 text-red-600" aria-label="Incorrect" />
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Answer Feedback */}
        {selectedOption !== null && (
          <div
            className={`mt-5 rounded-xl border p-4 ${
              answeredCorrectly
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : 'border-amber-200 bg-amber-50 text-amber-950'
            }`}
            role="status"
          >
            <p className="text-sm font-semibold">
              {answeredCorrectly
                ? 'Correct answer!'
                : `Not quite — Correct answer: ${OPTION_LETTERS[currentQ.correctIndex]}. ${currentQ.options[currentQ.correctIndex]}`}
            </p>
            <p className="mt-1 text-sm opacity-90">{currentQ.explanation}</p>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            disabled={selectedOption === null}
            onClick={handleNext}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-violet-700 px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-opacity hover:opacity-95 disabled:opacity-40 sm:w-auto"
          >
            <span>
              {currentIndex + 1 === subjectQuestions.length ? 'View Final Score' : 'Next Question'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
