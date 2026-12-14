export type BadgeId = 'eco_guardian' | 'cautionary_callout';

export interface PlayerProgress {
  unlockedBadges: {
    eco_guardian?: string;
    cautionary_callout?: string;
  };
  bestScore: number;
  completedRuns: number;
  sandboxCorrect: number;
  checkedHabits: string[];
}

const STORAGE_KEY = 'pilahceria_progress_v1';

const DEFAULT_PROGRESS: PlayerProgress = {
  unlockedBadges: {},
  bestScore: 0,
  completedRuns: 0,
  sandboxCorrect: 0,
  checkedHabits: [],
};

export function loadProgress(): PlayerProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    return {
      unlockedBadges: parsed.unlockedBadges ?? {},
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : 0,
      completedRuns: typeof parsed.completedRuns === 'number' ? parsed.completedRuns : 0,
      sandboxCorrect: typeof parsed.sandboxCorrect === 'number' ? parsed.sandboxCorrect : 0,
      checkedHabits: Array.isArray(parsed.checkedHabits) ? parsed.checkedHabits : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveRunOutcome(score: number, badge: BadgeId): PlayerProgress {
  const current = loadProgress();
  const today = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const updated: PlayerProgress = {
    ...current,
    unlockedBadges: {
      ...current.unlockedBadges,
      [badge]: current.unlockedBadges[badge] ?? today,
    },
    bestScore: Math.max(current.bestScore, score),
    completedRuns: current.completedRuns + 1,
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

export function saveSandboxScore(correctCount: number): PlayerProgress {
  const current = loadProgress();
  const updated: PlayerProgress = {
    ...current,
    sandboxCorrect: Math.max(current.sandboxCorrect, correctCount),
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

export function toggleDailyHabit(habitId: string): PlayerProgress {
  const current = loadProgress();
  const exists = current.checkedHabits.includes(habitId);
  const nextHabits = exists
    ? current.checkedHabits.filter((id) => id !== habitId)
    : [...current.checkedHabits, habitId];

  const updated: PlayerProgress = {
    ...current,
    checkedHabits: nextHabits,
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}
