export type TrackId = 'textbook-1' | 'textbook-2' | 'olympus-1' | 'olympus-2';

export type MainTab = 'textbook' | 'olympus' | 'free-study';

export type TutorStyle = 'socratic' | 'concept';

export type StudyStep = 1 | 2 | 3 | 4;

export interface ConceptRule {
  title: string;
  formula: string;
  explanation: string;
  watchOut: string;
}

export interface GuidedExample {
  id: string;
  english: string;
  chunked: string;
  structureNote: string;
  korean: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  sentence?: string;
  choices: [string, string, string, string];
  answerIndex: number;
  explanation: string;
}

export interface CurriculumUnit {
  id: string;
  trackId: TrackId;
  order: number;
  code: string; // e.g., "Lesson 1", "Unit 01"
  title: string;
  koreanTitle: string;
  summary: string;
  keyTags: string[];
  estimatedMinutes: number;
  conceptOverview: string;
  conceptRules: ConceptRule[];
  guidedExamples: GuidedExample[];
  quiz: QuizQuestion[];
  practiceMission: string;
  practicePassage: string;
  practiceGuideQuestion: string;
}

export interface UnitProgress {
  highestStep: StudyStep;
  quizPassed: boolean;
  quizBestScore: number;
  completed: boolean;
  customPassage?: string;
  updatedAt: number;
}

export interface UnitContextPayload {
  unitId: string;
  trackLabel: string;
  code: string;
  title: string;
  koreanTitle: string;
  currentStep: StudyStep;
  conceptSummary: string;
  keyTags: string[];
}
