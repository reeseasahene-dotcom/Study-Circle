export type StudySession = {
  id: string;
  goal: string;
  minutes: number;
  completedAt: string;
};

export const STUDY_SESSIONS_KEY = 'studycircle:completed-sessions';
export const STUDY_SESSION_EVENT = 'studycircle:session-completed';

export function readStudySessions(): StudySession[] {
  try {
    const stored = window.localStorage.getItem(STUDY_SESSIONS_KEY);
    if (!stored) return [];
    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is StudySession => Boolean(
      item && typeof item.id === 'string' && typeof item.goal === 'string' &&
      typeof item.minutes === 'number' && typeof item.completedAt === 'string'
    ));
  } catch {
    return [];
  }
}
