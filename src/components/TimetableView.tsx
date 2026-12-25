import {CheckCircle2, Circle, Plus, Trash2} from 'lucide-react';
import {type FormEvent, useMemo, useState} from 'react';
import {SUBJECTS} from '../data/subjects';
import type {StudyTask} from '../types';

interface TimetableViewProps {
  tasks: StudyTask[];
  onAddTask: (task: Omit<StudyTask, 'id' | 'completed'>) => void;
  onToggleTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
}

const DAY_OPTIONS: StudyTask['day'][] = [
  'Today',
  'Daily',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

const DURATION_OPTIONS = ['20 min', '30 min', '45 min', '60 min', '90 min'];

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

export function TimetableView({
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
}: TimetableViewProps) {
  const [subject, setSubject] = useState<string>(SUBJECTS[0].name);
  const [time, setTime] = useState('17:00');
  const [duration, setDuration] = useState('45 min');
  const [day, setDay] = useState<StudyTask['day']>('Today');
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setFormError('Please write a short daily task description.');
      return;
    }
    setFormError(null);
    onAddTask({
      subject,
      time,
      duration,
      day,
      title: trimmed,
    });
    setTitle('');
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  const filteredTasks = useMemo(() => {
    const sorted = [...tasks].sort((a, b) => a.time.localeCompare(b.time));
    if (filter === 'pending') return sorted.filter((t) => !t.completed);
    if (filter === 'completed') return sorted.filter((t) => t.completed);
    return sorted;
  }, [tasks, filter]);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Study Timetable
            </h1>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Add subjects, study times, and daily tasks. Tasks set to Today or Daily also appear on your Dashboard.
            </p>
          </div>
          <p className="font-mono text-sm font-semibold text-violet-700 tabular-nums">
            {completedCount}/{tasks.length} completed
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Add Study Task Form */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5 lg:self-start">
          <h2 className="text-base font-semibold text-slate-900">Add New Study Task</h2>
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label htmlFor="tt-subject" className="block text-xs font-medium text-slate-600">
                Subject
              </label>
              <select
                id="tt-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-violet-600 focus:outline-none"
              >
                {SUBJECTS.map((sub) => (
                  <option key={sub.id} value={sub.name}>
                    {sub.name}
                  </option>
                ))}
                <option value="General Revision">General Revision</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="tt-time" className="block text-xs font-medium text-slate-600">
                  Study Time
                </label>
                <input
                  id="tt-time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-200 bg-white px-3 font-mono text-sm text-slate-900 focus:border-violet-600 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="tt-duration" className="block text-xs font-medium text-slate-600">
                  Duration
                </label>
                <select
                  id="tt-duration"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-violet-600 focus:outline-none"
                >
                  {DURATION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="tt-day" className="block text-xs font-medium text-slate-600">
                Schedule Day
              </label>
              <select
                id="tt-day"
                value={day}
                onChange={(e) => setDay(e.target.value as StudyTask['day'])}
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-violet-600 focus:outline-none"
              >
                {DAY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="tt-title" className="block text-xs font-medium text-slate-600">
                Daily Task
              </label>
              <input
                id="tt-title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder="e.g., Practice Excel IF formula on marksheet"
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-600 focus:outline-none"
              />
              {formError && <p className="mt-1.5 text-xs font-medium text-red-600">{formError}</p>}
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-violet-700 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-opacity hover:opacity-95"
            >
              <Plus className="h-4 w-4" />
              <span>Add to Timetable</span>
            </button>
          </form>
        </section>

        {/* Task List */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <h2 className="text-base font-semibold text-slate-900">Your Schedule</h2>
            <div className="inline-flex rounded-xl bg-slate-100 p-1" role="group" aria-label="Filter tasks">
              {(['all', 'pending', 'completed'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold capitalize transition-colors whitespace-nowrap ${
                    filter === status
                      ? 'bg-white text-blue-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {filteredTasks.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500">
              {filter === 'all'
                ? 'No study tasks added yet. Use the form to schedule your first session.'
                : `No ${filter} tasks right now.`}
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {filteredTasks.map((task) => (
                <li key={task.id} className="flex items-start gap-2 py-3.5">
                  <button
                    type="button"
                    onClick={() => onToggleTask(task.id)}
                    className="flex min-h-[48px] flex-1 items-start gap-3 rounded-xl p-1.5 text-left transition-colors hover:bg-slate-50"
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
                      <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                        <span className={task.completed ? 'text-slate-400' : 'font-semibold text-blue-700'}>
                          {task.subject}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{formatTime12Hour(task.time)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{task.duration}</span>
                        <span aria-hidden="true">·</span>
                        <span>{task.day}</span>
                        {task.completed && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-violet-700">Completed</span>
                          </>
                        )}
                      </span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteTask(task.id)}
                    aria-label={`Delete task: ${task.title}`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
