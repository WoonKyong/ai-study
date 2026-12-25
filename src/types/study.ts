export type StudyMode = 'problem-solving' | 'syntax-analysis' | 'school-exam';

export type GeminiModel = 'gemini-2.5-flash' | 'gemini-2.5-pro';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: number;
  model?: GeminiModel;
}

export interface PersistedStudyState {
  passage: string;
  mode: StudyMode;
  model: GeminiModel;
  messages: ChatMessage[];
}
