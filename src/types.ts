export type Language = 'uz' | 'ru' | 'en';

export type ThemeMode = 'light' | 'dark';

export type FontScale = 'normal' | 'large';

export type VolumeUnit = 'mm³' | 'cm³' | 'dm³' | 'm³' | 'ml' | 'l';

export type StationId =
  | 'learn'
  | 'practice'
  | 'games'
  | 'cases'
  | 'test'
  | 'results';

export type BadgeId =
  | 'cube_master'
  | 'aquarium_keeper'
  | 'unit_wizard'
  | 'volume_detective'
  | 'no_hints_hero'
  | 'case_explorer'
  | 'test_champion';

export type TopicId = 'cube_cuboid' | 'units' | 'capacity' | 'water_problems';

export interface TestResultRecord {
  id: string;
  dateISO: string;
  score: number;
  total: number;
  percent: number;
  grade: 2 | 3 | 4 | 5;
  byTopic: Record<TopicId, { correct: number; total: number }>;
  durationSeconds: number;
}

export interface StudentProfile {
  name: string;
  className: string;
  language: Language;
  theme: ThemeMode;
  fontScale: FontScale;
  muted: boolean;
  prefer2D: boolean;
  teacherUnlocked: boolean;
  teacherPin: string;
  stars: number;
  completedLessons: number[]; // 1..5
  practiceSolved: number;
  practiceNoHintCount: number;
  gamesPlayed: Record<string, number>;
  bestConverterScore: number;
  completedCases: string[];
  reflections: Record<string, string>;
  testHistory: TestResultRecord[];
  badges: BadgeId[];
  dailyTeaserSolvedDate: string | null;
}

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface GuidedStep {
  id: string;
  prompt: Record<Language, string>;
  expectedValue: number;
  expectedUnit?: VolumeUnit | 'cm' | 'm' | 'dm' | 'min' | 'days' | 'count';
  hint: Record<Language, string>;
}

export interface PracticeProblem {
  id: string;
  difficulty: Difficulty;
  topic: TopicId;
  title: Record<Language, string>;
  question: Record<Language, string>;
  visualBox?: {
    a: number;
    b: number;
    c: number;
    waterHeight?: number;
    dimUnit: 'cm' | 'dm' | 'm';
  };
  estimateChallenge?: {
    prompt: Record<Language, string>;
    options: string[];
    correctIndex: number;
  };
  expectedValue: number;
  expectedUnit: VolumeUnit | 'cm' | 'm' | 'dm' | 'min' | 'days' | 'count';
  strictUnit: boolean; // if false, equivalent volume/capacity units are accepted!
  allowUnitSelector: boolean;
  guidedSteps: GuidedStep[];
  hint: Record<Language, string>;
  stepsExplanation: Record<Language, string[]>;
  // For smart mistake detection
  meta?: {
    a?: number;
    b?: number;
    c?: number;
    waterHeight?: number;
    conversionFactor?: number;
    isCube?: boolean;
    containerHeight?: number;
  };
}

export type QuestionType =
  | 'mcq'
  | 'number_unit'
  | 'true_false'
  | 'matching'
  | 'word_problem';

export interface TestQuestion {
  id: string;
  topic: TopicId;
  type: QuestionType;
  prompt: Record<Language, string>;
  // For mcq / true_false / word_problem with choices
  options?: Record<Language, string[]>;
  correctOptionIndex?: number;
  // For number_unit
  expectedValue?: number;
  expectedUnit?: VolumeUnit | 'count' | 'min' | 'cm' | 'm' | 'dm';
  strictUnit?: boolean;
  // For matching (3 pairs)
  matchPairs?: {
    left: Record<Language, string>;
    right: Record<Language, string>;
  }[];
  explanation: Record<Language, string[]>;
}
