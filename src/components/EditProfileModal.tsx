import {RotateCcw, X} from 'lucide-react';
import {type FormEvent, useState} from 'react';
import type {StudentProfile} from '../types';

interface EditProfileModalProps {
  profile: StudentProfile;
  onSave: (updated: Partial<StudentProfile>) => void;
  onResetDemo: () => void;
  onClose: () => void;
}

export function EditProfileModal({
  profile,
  onSave,
  onResetDemo,
  onClose,
}: EditProfileModalProps) {
  const [name, setName] = useState(profile.name);
  const [rollNumber, setRollNumber] = useState(profile.rollNumber);
  const [program, setProgram] = useState(profile.program);
  const [batch, setBatch] = useState(profile.batch);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return;
    onSave({
      name: cleanName,
      rollNumber: rollNumber.trim() || profile.rollNumber,
      program: program.trim() || profile.program,
      batch: batch.trim() || profile.batch,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-profile-title"
    >
      <div className="w-full max-w-md rounded-t-3xl bg-white p-6 shadow-xl sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 id="edit-profile-title" className="text-lg font-bold text-slate-900">
            Student Profile
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile dialog"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label htmlFor="profile-name" className="block text-xs font-medium text-slate-600">
              Student Name
            </label>
            <input
              id="profile-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-violet-600 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="profile-roll" className="block text-xs font-medium text-slate-600">
                Roll Number
              </label>
              <input
                id="profile-roll"
                type="text"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-200 px-3.5 font-mono text-sm text-slate-900 focus:border-violet-600 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="profile-batch" className="block text-xs font-medium text-slate-600">
                Batch
              </label>
              <input
                id="profile-batch"
                type="text"
                value={batch}
                onChange={(e) => setBatch(e.target.value)}
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-violet-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="profile-program" className="block text-xs font-medium text-slate-600">
              Program / Course
            </label>
            <input
              id="profile-program"
              type="text"
              value={program}
              onChange={(e) => setProgram(e.target.value)}
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-violet-600 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <button
              type="submit"
              className="min-h-[48px] w-full rounded-xl bg-gradient-to-r from-blue-700 to-violet-700 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => {
                onResetDemo();
                onClose();
              }}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Event Demo Data</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
