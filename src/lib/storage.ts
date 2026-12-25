export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

export const STORAGE_KEYS = {
  profile: 'lal_edu_profile_v1',
  quizResults: 'lal_edu_quiz_results_v1',
  tasks: 'lal_edu_tasks_v1',
  readNotes: 'lal_edu_read_notes_v1',
  chatMessages: 'lal_edu_chat_messages_v1',
};
