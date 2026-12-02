import { Language, StudentProfile, ThemeMode } from '../types';

const STORAGE_KEY = 'tomchi_math_profile_v1';

export function getSystemTheme(): ThemeMode {
  try {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    ) {
      return 'dark';
    }
  } catch {
    // ignore
  }
  return 'light';
}

export function createDefaultProfile(
  name = '',
  className = '',
  language: Language = 'uz',
): StudentProfile {
  return {
    name,
    className,
    language,
    theme: getSystemTheme(),
    fontScale: 'normal',
    muted: false,
    prefer2D: false,
    teacherUnlocked: false,
    teacherPin: '1234',
    stars: 0,
    completedLessons: [],
    practiceSolved: 0,
    practiceNoHintCount: 0,
    gamesPlayed: {},
    bestConverterScore: 0,
    completedCases: [],
    reflections: {},
    testHistory: [],
    badges: [],
    dailyTeaserSolvedDate: null,
  };
}

export function loadProfile(): StudentProfile | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StudentProfile>;
    if (!parsed || typeof parsed !== 'object') return null;
    const base = createDefaultProfile(
      typeof parsed.name === 'string' ? parsed.name : '',
      typeof parsed.className === 'string' ? parsed.className : '',
      parsed.language === 'ru' || parsed.language === 'en' ? parsed.language : 'uz',
    );
    return {
      ...base,
      ...parsed,
      completedLessons: Array.isArray(parsed.completedLessons)
        ? parsed.completedLessons
        : [],
      gamesPlayed:
        parsed.gamesPlayed && typeof parsed.gamesPlayed === 'object'
          ? parsed.gamesPlayed
          : {},
      completedCases: Array.isArray(parsed.completedCases)
        ? parsed.completedCases
        : [],
      reflections:
        parsed.reflections && typeof parsed.reflections === 'object'
          ? parsed.reflections
          : {},
      testHistory: Array.isArray(parsed.testHistory) ? parsed.testHistory : [],
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
    };
  } catch {
    return null;
  }
}

export function saveProfile(profile: StudentProfile): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Gracefully continue when localStorage is unavailable
  }
}

export function clearProfileStorage(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
