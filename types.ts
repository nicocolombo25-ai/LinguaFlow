export enum Language {
  SPANISH = 'Spanish',
  FRENCH = 'French',
  GERMAN = 'German',
  ITALIAN = 'Italian',
  JAPANESE = 'Japanese',
  PORTUGUESE = 'Portuguese',
  ENGLISH = 'English' // For ESL learners
}

export enum Proficiency {
  BEGINNER = 'Beginner',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced'
}

export enum Mode {
  CASUAL = 'Casual Chat',
  STRUCTURED = 'Structured Lesson'
}

export interface Feedback {
  originalText: string;
  correction: string;
  explanation: string;
  type: 'grammar' | 'vocabulary' | 'syntax' | 'praise';
  tone: 'encouraging' | 'neutral';
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
  feedback?: Feedback | null; // Only user messages might have feedback attached
}

export interface Goal {
  id: string;
  text: string;
  completed: boolean;
}

export interface LearningStats {
  vocabularyCount: number;
  grammarScore: number; // 0-100
  totalMessages: number;
  streakDays: number;
  history: { date: string; score: number }[];
}

export interface AppState {
  language: Language;
  proficiency: Proficiency;
  mode: Mode;
  goals: Goal[];
  stats: LearningStats;
}