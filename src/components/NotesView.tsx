import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  MessageSquareText,
  Search,
} from 'lucide-react';
import {useMemo, useState} from 'react';
import {SAMPLE_NOTES} from '../data/notes';
import {SUBJECTS, SUBJECT_MAP} from '../data/subjects';
import type {StudyNote, SubjectId} from '../types';

interface NotesViewProps {
  readNoteIds: string[];
  onToggleReadNote: (noteId: string) => void;
  onAskAiTopic: (topicQuestion: string) => void;
  onStartSubjectQuiz: (subjectId: SubjectId) => void;
}

export function NotesView({
  readNoteIds,
  onToggleReadNote,
  onAskAiTopic,
  onStartSubjectQuiz,
}: NotesViewProps) {
  const [selectedSubject, setSelectedSubject] = useState<'all' | SubjectId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SAMPLE_NOTES.filter((note) => {
      if (selectedSubject !== 'all' && note.subjectId !== selectedSubject) {
        return false;
      }
      if (!q) return true;
      return (
        note.title.toLowerCase().includes(q) ||
        note.summary.toLowerCase().includes(q) ||
        note.chapter.toLowerCase().includes(q) ||
        SUBJECT_MAP[note.subjectId].name.toLowerCase().includes(q)
      );
    });
  }, [selectedSubject, searchQuery]);

  const activeNote: StudyNote | undefined = activeNoteId
    ? SAMPLE_NOTES.find((n) => n.id === activeNoteId)
    : undefined;

  if (activeNote) {
    const subject = SUBJECT_MAP[activeNote.subjectId];
    const isRead = readNoteIds.includes(activeNote.id);
    const subjectNotes = SAMPLE_NOTES.filter((n) => n.subjectId === activeNote.subjectId);
    const currentIdx = subjectNotes.findIndex((n) => n.id === activeNote.id);
    const prevNote = currentIdx > 0 ? subjectNotes[currentIdx - 1] : null;
    const nextNote =
      currentIdx >= 0 && currentIdx < subjectNotes.length - 1 ? subjectNotes[currentIdx + 1] : null;

    return (
      <article className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveNoteId(null)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Notes</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleReadNote(activeNote.id)}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
              isRead
                ? 'border-violet-200 bg-violet-50 text-violet-800 hover:bg-violet-100'
                : 'border-slate-200 bg-white text-slate-700 hover:border-violet-300 hover:text-violet-700'
            }`}
          >
            {isRead ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
            <span>{isRead ? 'Marked as Read' : 'Mark as Read'}</span>
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span className="text-blue-700">{subject.name}</span>
            <span aria-hidden="true">·</span>
            <span>{activeNote.chapter}</span>
            <span aria-hidden="true">·</span>
            <span>{activeNote.readTime}</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
            {activeNote.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {activeNote.summary}
          </p>

          <div className="mt-7 space-y-7 border-t border-slate-100 pt-6">
            {activeNote.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-lg font-semibold text-slate-900">{section.heading}</h2>
                <p className="max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                  {section.body}
                </p>
                {section.codeOrFormula && (
                  <div className="overflow-x-auto rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-3 font-mono text-xs text-blue-900 sm:text-sm">
                    {section.codeOrFormula}
                  </div>
                )}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc space-y-2 ps-5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {activeNote.shortcuts && activeNote.shortcuts.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-lg font-semibold text-slate-900">Useful Shortcuts</h2>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="px-4 py-2.5">Shortcut Keys</th>
                        <th className="px-4 py-2.5">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {activeNote.shortcuts.map((item) => (
                        <tr key={item.keys}>
                          <td className="px-4 py-2.5 font-mono text-xs font-medium text-blue-800 whitespace-nowrap sm:text-sm">
                            {item.keys}
                          </td>
                          <td className="px-4 py-2.5 text-slate-700">{item.action}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            <section className="rounded-xl border border-violet-200 bg-violet-50/60 p-4 sm:p-5">
              <h3 className="text-sm font-semibold text-violet-900">Exam &amp; Practical Tip</h3>
              <p className="mt-1 text-sm leading-relaxed text-violet-950/85">{activeNote.examTip}</p>
            </section>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() =>
                onAskAiTopic(
                  `Explain "${activeNote.title}" from ${subject.name} in simple words with one practical example.`,
                )
              }
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-violet-700 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-opacity hover:opacity-95 whitespace-nowrap"
            >
              <MessageSquareText className="h-4 w-4" />
              <span>Ask AI About This Topic</span>
            </button>

            <button
              type="button"
              onClick={() => onStartSubjectQuiz(activeNote.subjectId)}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-800 whitespace-nowrap"
            >
              <span>Practice {subject.shortName} Quiz</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {(prevNote || nextNote) && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {prevNote ? (
              <button
                type="button"
                onClick={() => setActiveNoteId(prevNote.id)}
                className="flex min-h-[60px] flex-col items-start rounded-2xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-blue-300"
              >
                <span className="text-xs text-slate-500">Previous Note</span>
                <span className="mt-0.5 text-sm font-semibold text-slate-900">{prevNote.title}</span>
              </button>
            ) : (
              <div className="hidden sm:block" />
            )}
            {nextNote && (
              <button
                type="button"
                onClick={() => setActiveNoteId(nextNote.id)}
                className="flex min-h-[60px] flex-col items-end rounded-2xl border border-slate-200 bg-white p-4 text-right transition-colors hover:border-blue-300"
              >
                <span className="text-xs text-slate-500">Next Note</span>
                <span className="mt-0.5 text-sm font-semibold text-slate-900">{nextNote.title}</span>
              </button>
            )}
          </div>
        )}
      </article>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header & Search */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Digital Notes
            </h1>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Organized study chapters · {readNoteIds.length} of {SAMPLE_NOTES.length} completed
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="notes-search" className="sr-only">
              Search notes
            </label>
            <input
              id="notes-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes or topics..."
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-600 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Subject Filter Tabs */}
        <div
          className="mt-4 flex gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Filter notes by subject"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedSubject === 'all'}
            onClick={() => setSelectedSubject('all')}
            className={`min-h-[40px] shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap sm:text-sm ${
              selectedSubject === 'all'
                ? 'bg-gradient-to-r from-blue-700 to-violet-700 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
            }`}
          >
            All Subjects ({SAMPLE_NOTES.length})
          </button>
          {SUBJECTS.map((sub) => {
            const active = selectedSubject === sub.id;
            return (
              <button
                key={sub.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedSubject(sub.id)}
                className={`min-h-[40px] shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap sm:text-sm ${
                  active
                    ? 'bg-gradient-to-r from-blue-700 to-violet-700 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {sub.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Notes Grid */}
      {filteredNotes.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
          <p className="text-sm font-medium text-slate-700">No notes matched &ldquo;{searchQuery}&rdquo;.</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedSubject('all');
            }}
            className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-50"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredNotes.map((note) => {
            const subject = SUBJECT_MAP[note.subjectId];
            const isRead = readNoteIds.includes(note.id);
            return (
              <button
                key={note.id}
                type="button"
                onClick={() => setActiveNoteId(note.id)}
                className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-blue-300 hover:bg-blue-50/25 active:scale-[0.99]"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-blue-700 truncate">{subject.name}</span>
                  {isRead ? (
                    <span className="inline-flex shrink-0 items-center gap-1 font-medium text-violet-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Read</span>
                    </span>
                  ) : (
                    <span className="shrink-0">{note.readTime}</span>
                  )}
                </div>

                <h2 className="mt-2.5 text-base font-semibold leading-snug text-slate-900">
                  {note.title}
                </h2>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {note.summary}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
                  <span>{note.chapter}</span>
                  <span className="inline-flex items-center gap-1 text-blue-700">
                    <span>Open Note</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
