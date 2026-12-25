import type { GeminiModel, StudyMode } from '@/types/study';

export const STORAGE_KEY = 'socratic-eng-tutor-state-v1';

export const DEFAULT_MODEL: GeminiModel = 'gemini-2.5-flash';
export const DEFAULT_MODE: StudyMode = 'problem-solving';

export const ALLOWED_MODELS: readonly GeminiModel[] = [
  'gemini-2.5-flash',
  'gemini-2.5-pro',
] as const;

export const ALLOWED_MODES: readonly StudyMode[] = [
  'problem-solving',
  'syntax-analysis',
  'school-exam',
] as const;

export interface StudyModeOption {
  id: StudyMode;
  label: string;
  subtitle: string;
  description: string;
}

export const STUDY_MODES: readonly StudyModeOption[] = [
  {
    id: 'problem-solving',
    label: '문제 풀이',
    subtitle: '빈칸 · 순서 · 삽입 · 어법',
    description: '정답을 바로 알려주지 않고 단서와 논리 흐름을 스스로 찾도록 이끌어 줘요.',
  },
  {
    id: 'syntax-analysis',
    label: '구문 분석',
    subtitle: '긴 문장 직독직해 · 주어/동사',
    description: '복잡한 수식어구를 괄호로 묶고 주어·동사 뼈대를 함께 찾아 해석해요.',
  },
  {
    id: 'school-exam',
    label: '내신 변형 문제',
    subtitle: '어법 · 어휘 · 서술형 영작',
    description: '학교 내신에 자주 나오는 포인트로 변형 문제를 내고 단계별로 점검해요.',
  },
] as const;

export const QUICK_QUESTIONS: readonly string[] = [
  '이 지문의 핵심 주제가 뭐야?',
  '가장 어려운 문장 구문 분석 도와줘',
  '내신 대비 변형 문제 1개 내줘',
] as const;

export const SAMPLE_PASSAGE = `Many students assume that simply rereading their notes or highlighting key sentences is the most effective way to prepare for an exam. Because the material feels increasingly familiar with each pass, learners often mistake this sense of ease for genuine mastery. However, cognitive psychologists have repeatedly demonstrated that passive review creates an illusion of competence rather than durable understanding. When learners instead close their books and force themselves to retrieve information from memory—a strategy known as retrieval practice—the brain must reconstruct the neural pathways associated with that knowledge. Although this process feels noticeably slower and more effortful in the short term, it strengthens long-term retention far more reliably than repeated exposure. Therefore, the very difficulty that makes students doubt their progress is often the clearest signal that ____________________.`;

export const WELCOME_MESSAGE =
  '안녕! 고2 영어 독학을 도와줄 AI 튜터야.\n\n왼쪽에 영어 지문을 붙여넣거나 문제집 사진을 올려줘. 바로 정답을 알려주기보다, 네가 스스로 핵심 단서를 찾아낼 수 있게 질문으로 도와줄게. 오늘 어떤 지문부터 같이 볼까?';
