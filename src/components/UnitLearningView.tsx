'use client';

import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Bot,
  Camera,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  Layers,
  Loader2,
  Lock,
  MessageSquareText,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { UnitAiTutor } from '@/components/UnitAiTutor';
import { getNextUnitInTrack, getTrackMeta } from '@/data/curriculum';
import type { ChatMessage, GeminiModel } from '@/types/study';
import type {
  CurriculumUnit,
  StudyStep,
  TutorStyle,
  UnitProgress,
} from '@/types/curriculum';

interface UnitLearningViewProps {
  unit: CurriculumUnit;
  progress: UnitProgress;
  messages: ChatMessage[];
  tutorStyle: TutorStyle;
  model: GeminiModel;
  isSending: boolean;
  chatError: string | null;
  onUpdateProgress: (patch: Partial<UnitProgress>) => void;
  onTutorStyleChange: (style: TutorStyle) => void;
  onModelChange: (model: GeminiModel) => void;
  onSendMessage: (
    content: string,
    step: StudyStep,
    activePassage: string,
    overrideStyle?: TutorStyle
  ) => void;
  onResetChat: () => void;
  onDismissError: () => void;
  onSelectUnit: (unitId: string) => void;
  onBackToDashboard: () => void;
}

const STEP_ITEMS: Array<{ step: StudyStep; shortLabel: string; title: string }> = [
  { step: 1, shortLabel: '1. 기본 개념', title: '기본 개념 완벽 이해' },
  { step: 2, shortLabel: '2. 예문·구문', title: '예문·구문 끊어 읽기 훈련' },
  { step: 3, shortLabel: '3. 개념 퀴즈', title: '개념 확인 퀴즈 (통과제)' },
  { step: 4, shortLabel: '4. 실전 적용', title: '실전 지문 적용 & OCR' },
];

export function UnitLearningView({
  unit,
  progress,
  messages,
  tutorStyle,
  model,
  isSending,
  chatError,
  onUpdateProgress,
  onTutorStyleChange,
  onModelChange,
  onSendMessage,
  onResetChat,
  onDismissError,
  onSelectUnit,
  onBackToDashboard,
}: UnitLearningViewProps) {
  const [currentStep, setCurrentStep] = useState<StudyStep>(
    progress.completed ? 1 : progress.highestStep
  );
  const [mobilePane, setMobilePane] = useState<'lesson' | 'ai'>('lesson');
  const [revealedExamples, setRevealedExamples] = useState<Record<string, boolean>>({});
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isExtractingOcr, setIsExtractingOcr] = useState(false);
  const [ocrFeedback, setOcrFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const trackMeta = getTrackMeta(unit.trackId);
  const nextUnit = getNextUnitInTrack(unit);
  const activePassage = progress.customPassage ?? unit.practicePassage;

  // Reset local interaction state when switching units
  useEffect(() => {
    setCurrentStep(progress.completed ? 1 : progress.highestStep);
    setRevealedExamples({});
    setSelectedAnswers({});
    setOcrFeedback(null);
    setMobilePane('lesson');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit.id]);

  // Quiz score tracking
  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = unit.quiz.reduce((acc, q) => {
    return acc + (selectedAnswers[q.id] === q.answerIndex ? 1 : 0);
  }, 0);
  const passThreshold = Math.min(2, unit.quiz.length);
  const quizPassedNow =
    progress.quizPassed || (answeredCount === unit.quiz.length && correctCount >= passThreshold);

  const handleSelectQuizChoice = (questionId: string, choiceIndex: number) => {
    const nextAnswers = { ...selectedAnswers, [questionId]: choiceIndex };
    setSelectedAnswers(nextAnswers);

    const totalAnswered = Object.keys(nextAnswers).length;
    const score = unit.quiz.reduce(
      (acc, q) => acc + (nextAnswers[q.id] === q.answerIndex ? 1 : 0),
      0
    );

    if (totalAnswered === unit.quiz.length && score >= passThreshold) {
      onUpdateProgress({
        quizPassed: true,
        quizBestScore: Math.max(progress.quizBestScore, score),
        highestStep: Math.max(progress.highestStep, 4) as StudyStep,
      });
    } else if (score > progress.quizBestScore) {
      onUpdateProgress({ quizBestScore: score });
    }
  };

  const unlockAndGoStep = (targetStep: StudyStep) => {
    if (targetStep > progress.highestStep) {
      onUpdateProgress({ highestStep: targetStep });
    }
    setCurrentStep(targetStep);
  };

  const handleAskAi = (promptText: string, preferredStyle?: TutorStyle) => {
    if (preferredStyle) {
      onTutorStyleChange(preferredStyle);
    }
    setMobilePane('ai');
    onSendMessage(promptText, currentStep, activePassage, preferredStyle);
  };

  const handleOcrUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setIsExtractingOcr(true);
    setOcrFeedback(null);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const response = await fetch('/api/ocr', { method: 'POST', body: formData });
      const data = (await response.json()) as { text?: string; error?: string };

      if (!response.ok || !data.text) {
        throw new Error(data.error || '지문 추출에 실패했습니다.');
      }

      onUpdateProgress({ customPassage: data.text });
      setOcrFeedback({
        type: 'success',
        text: '교재 사진에서 영어 지문을 추출해 적용했어요!',
      });
    } catch (error) {
      setOcrFeedback({
        type: 'error',
        text: error instanceof Error ? error.message : '이미지 처리 중 오류가 발생했습니다.',
      });
    } finally {
      setIsExtractingOcr(false);
    }
  };

  const handleCompleteUnit = () => {
    onUpdateProgress({
      highestStep: 4,
      quizPassed: true,
      completed: true,
    });
  };

  const userMsgCount = messages.filter((m) => m.role === 'user').length;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* Mobile Pane Switcher (< lg) */}
      <nav
        aria-label="학습 화면 전환"
        className="grid shrink-0 grid-cols-2 border-b border-slate-200 bg-white p-1.5 lg:hidden"
      >
        <button
          type="button"
          onClick={() => setMobilePane('lesson')}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
            mobilePane === 'lesson'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          단계별 학습 (Step {currentStep}/4)
        </button>

        <button
          type="button"
          onClick={() => setMobilePane('ai')}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
            mobilePane === 'ai'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <MessageSquareText className="h-3.5 w-3.5" />
          AI 도우미
          {userMsgCount > 0 && (
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                mobilePane === 'ai'
                  ? 'bg-white/20 text-white'
                  : 'bg-indigo-100 text-indigo-700'
              }`}
            >
              {userMsgCount}
            </span>
          )}
        </button>
      </nav>

      {/* Desktop 58/42 Split / Mobile Tabbed */}
      <div className="min-h-0 flex-1 lg:grid lg:grid-cols-12 lg:divide-x lg:divide-slate-200">
        {/* LEFT: 4-Step Mastery Pane */}
        <section
          aria-label="단원 4단계 완전학습"
          className={`flex h-full min-h-0 flex-col bg-slate-50/70 lg:col-span-7 ${
            mobilePane === 'lesson' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          {/* Stepper Header */}
          <div className="shrink-0 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-700">
                    {trackMeta?.shortTitle}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                    {unit.code}
                  </span>
                  {progress.completed && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" />
                      마스터 완료
                    </span>
                  )}
                </div>
                <h2 className="mt-1 text-base font-bold text-slate-900 sm:text-lg">
                  {unit.title}
                </h2>
                <p className="text-xs text-slate-500">{unit.koreanTitle}</p>
              </div>
            </div>

            {/* 4-Step Bar */}
            <div className="mt-3 grid grid-cols-4 gap-1.5">
              {STEP_ITEMS.map(({ step, shortLabel }) => {
                const isUnlocked = step <= progress.highestStep || progress.completed;
                const isActive = currentStep === step;
                const isDone =
                  progress.completed ||
                  (step < progress.highestStep) ||
                  (step === 3 && progress.quizPassed);

                return (
                  <button
                    key={step}
                    type="button"
                    disabled={!isUnlocked}
                    onClick={() => isUnlocked && setCurrentStep(step)}
                    className={`flex items-center justify-center gap-1 rounded-xl border px-2 py-2 text-[11px] font-bold transition sm:text-xs ${
                      isActive
                        ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                        : isDone
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                          : isUnlocked
                            ? 'border-slate-200 bg-white text-slate-700 hover:border-indigo-200 hover:bg-indigo-50/50'
                            : 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
                    }`}
                  >
                    {!isUnlocked ? (
                      <Lock className="h-3 w-3 shrink-0" />
                    ) : isDone && !isActive ? (
                      <Check className="h-3.5 w-3.5 shrink-0" />
                    ) : null}
                    <span className="truncate">{shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step Body */}
          <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6">
            {/* ==================== STEP 1: CONCEPT ==================== */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="flex flex-col gap-3.5 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 sm:flex-row sm:items-center">
                  <img
                    src="/images/ain/concept-aha.jpg"
                    alt="개념을 떠올리는 아인이 수채화 일러스트"
                    className="h-24 w-24 shrink-0 rounded-2xl border border-white bg-white object-cover shadow-sm"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-indigo-700">
                      <Sparkles className="h-4 w-4" />
                      Step 1 · 기본 개념 먼저 확실히 잡기
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                      {unit.conceptOverview}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {unit.keyTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-indigo-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700"
                        >
                          # {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {unit.conceptRules.map((rule, index) => (
                  <div
                    key={rule.title}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                        <span className="mr-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-[11px] text-white">
                          {index + 1}
                        </span>
                        {rule.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          handleAskAi(
                            `"${rule.title}" 개념이 조금 헷갈려. 쉬운 비유와 짧은 예문으로 이해되게 설명해줘!`,
                            'concept'
                          )
                        }
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 transition hover:bg-indigo-100"
                      >
                        <HelpCircle className="h-3.5 w-3.5" />
                        AI 쉽게 설명
                      </button>
                    </div>

                    <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs font-semibold text-indigo-700 sm:text-[13px]">
                      {rule.formula}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-700">
                      {rule.explanation}
                    </p>

                    <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-xs leading-relaxed text-amber-900">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <div>
                        <strong className="font-bold">시험 함정 주의: </strong>
                        {rule.watchOut}
                      </div>
                    </div>
                  </div>
                ))}

                <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      handleAskAi(
                        `${unit.code} 핵심 개념을 내가 제대로 이해했는지 아주 쉬운 확인 질문 1개만 해줘!`,
                        'concept'
                      )
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-4 py-2.5 text-xs font-bold text-indigo-700 transition hover:bg-indigo-50"
                  >
                    <Bot className="h-4 w-4" />
                    AI에게 개념 이해 점검받기
                  </button>

                  <button
                    type="button"
                    onClick={() => unlockAndGoStep(2)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.99]"
                  >
                    개념 이해 완료 · Step 2 예문 훈련
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* ==================== STEP 2: EXAMPLES ==================== */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-indigo-700">
                    <Layers className="h-4 w-4" />
                    Step 2 · 예문으로 구문 뼈대 & 끊어 읽기 훈련
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                    바로 해석을 보지 말고, 먼저 머릿속으로 주어(S)·동사(V)와 핵심 구조를 짚어 본 뒤 <strong>[구조 · 해석 확인]</strong> 버튼을 눌러 확인해 보세요!
                  </p>
                </div>

                {unit.guidedExamples.map((example, idx) => {
                  const isRevealed = Boolean(revealedExamples[example.id]);
                  return (
                    <div
                      key={example.id}
                      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                          핵심 예문 {idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleAskAi(
                              `이 예문의 문장 구조(주어·동사·핵심 문법)를 내가 먼저 찾아볼게. 힌트 질문해줘:\n"${example.english}"`,
                              'socratic'
                            )
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                        >
                          <Bot className="h-3.5 w-3.5 text-indigo-600" />
                          AI 구문 질문
                        </button>
                      </div>

                      <p className="mt-3 rounded-xl bg-slate-50 p-3.5 text-[15px] font-medium leading-[1.75] text-slate-900">
                        {example.english}
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          setRevealedExamples((prev) => ({
                            ...prev,
                            [example.id]: !prev[example.id],
                          }))
                        }
                        className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50/80 px-3 py-1.5 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100"
                      >
                        {isRevealed ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            구조 · 해석 숨기기
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            끊어 읽기 · 구조 해설 확인하기
                          </>
                        )}
                      </button>

                      {isRevealed && (
                        <div className="mt-3 space-y-2.5 rounded-xl border border-indigo-100 bg-indigo-50/40 p-3.5 text-xs leading-relaxed">
                          <div>
                            <span className="font-bold text-indigo-700">끊어 읽기: </span>
                            <span className="font-mono text-slate-800">{example.chunked}</span>
                          </div>
                          <div>
                            <span className="font-bold text-indigo-700">핵심 포인트: </span>
                            <span className="text-slate-700">{example.structureNote}</span>
                          </div>
                          <div className="border-t border-indigo-100 pt-2 text-slate-800">
                            <span className="font-bold text-slate-600">해석: </span>
                            {example.korean}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
                  >
                    ← 개념 다시 보기
                  </button>
                  <button
                    type="button"
                    onClick={() => unlockAndGoStep(3)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.99]"
                  >
                    예문 훈련 완료 · Step 3 개념 퀴즈
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* ==================== STEP 3: MASTERY QUIZ ==================== */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4">
                  <div>
                    <div className="text-xs font-bold text-indigo-700">
                      Step 3 · 개념 확인 퀴즈 ({passThreshold}문제 이상 정답 시 Step 4 열림)
                    </div>
                    <p className="mt-1 text-xs text-slate-700">
                      틀린 문제는 해설을 읽거나 AI 튜터에게 힌트를 받아 확실히 이해한 뒤 넘어가요.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-indigo-700 shadow-sm">
                      정답 {correctCount} / {unit.quiz.length}
                    </span>
                    {answeredCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setSelectedAnswers({})}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                      >
                        <RotateCcw className="h-3 w-3" />
                        다시 풀기
                      </button>
                    )}
                  </div>
                </div>

                {unit.quiz.map((q, qIdx) => {
                  const picked = selectedAnswers[q.id];
                  const hasAnswered = picked !== undefined;
                  const isCorrect = picked === q.answerIndex;

                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-slate-900">
                          <span className="mr-1.5 text-indigo-600">Q{qIdx + 1}.</span>
                          {q.prompt}
                        </h3>
                        {hasAnswered && (
                          <span
                            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              isCorrect
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-rose-50 text-rose-700'
                            }`}
                          >
                            {isCorrect ? '정답!' : '오답'}
                          </span>
                        )}
                      </div>

                      {q.sentence && (
                        <p className="mt-2.5 whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm leading-relaxed text-slate-800">
                          {q.sentence}
                        </p>
                      )}

                      <div className="mt-3 space-y-2">
                        {q.choices.map((choice, cIdx) => {
                          const isSelected = picked === cIdx;
                          const isRightChoice = cIdx === q.answerIndex;

                          let btnStyle =
                            'border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40';
                          if (hasAnswered) {
                            if (isRightChoice) {
                              btnStyle =
                                'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                            } else if (isSelected && !isRightChoice) {
                              btnStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                            } else {
                              btnStyle = 'border-slate-200 bg-slate-50/60 text-slate-500';
                            }
                          }

                          return (
                            <button
                              key={choice}
                              type="button"
                              onClick={() => handleSelectQuizChoice(q.id, cIdx)}
                              className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs leading-relaxed transition sm:text-sm ${btnStyle}`}
                            >
                              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-[11px] font-bold">
                                {cIdx + 1}
                              </span>
                              <span>{choice}</span>
                            </button>
                          );
                        })}
                      </div>

                      {hasAnswered && (
                        <div
                          className={`mt-3 rounded-xl border p-3 text-xs leading-relaxed ${
                            isCorrect
                              ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
                              : 'border-rose-200 bg-rose-50/70 text-rose-900'
                          }`}
                        >
                          <p>{q.explanation}</p>
                          {!isCorrect && (
                            <button
                              type="button"
                              onClick={() =>
                                handleAskAi(
                                  `Q${qIdx + 1} 문제를 틀렸어! 문제: "${q.prompt} ${q.sentence ?? ''}" 내가 ${picked + 1}번("${q.choices[picked]}")을 골랐는데 왜 틀렸는지 개념부터 쉽게 설명해줘.`,
                                  'concept'
                                )
                              }
                              className="mt-2 inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-indigo-700 shadow-sm hover:bg-indigo-50"
                            >
                              <Bot className="h-3.5 w-3.5" />
                              틀린 이유 AI에게 쉽게 질문하기
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}

                {quizPassedNow && (
                  <div className="flex items-center gap-3.5 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-3.5 shadow-sm">
                    <img
                      src="/images/ain/quiz-cheer.jpg"
                      alt="퀴즈를 통과하고 기뻐하는 아인이 일러스트"
                      className="h-16 w-16 shrink-0 rounded-xl border border-white bg-white object-cover shadow-sm"
                    />
                    <div>
                      <p className="text-xs font-bold text-emerald-800">
                        와, 아인이 개념 체크 퀴즈 통과!
                      </p>
                      <p className="mt-0.5 text-xs text-emerald-700">
                        이제 Step 4 실전 지문 적용으로 넘어가서 배운 개념을 직접 써먹어 보자!
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
                  >
                    ← 예문 다시 보기
                  </button>

                  {quizPassedNow ? (
                    <button
                      type="button"
                      onClick={() => unlockAndGoStep(4)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      개념 통과! Step 4 실전 지문 적용으로
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <div className="rounded-xl border border-slate-200 bg-slate-100 px-4 py-2.5 text-center text-xs font-semibold text-slate-500">
                      3문제를 모두 풀고 {passThreshold}문제 이상 맞히면 Step 4가 열려요!
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ==================== STEP 4: PRACTICE & OCR ==================== */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <div className="flex flex-col gap-3.5 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 sm:flex-row sm:items-center">
                  <img
                    src="/images/ain/ocr-notebook.jpg"
                    alt="교재 사진을 찍어 지문을 적용하는 아인이 일러스트"
                    className="h-24 w-32 shrink-0 rounded-xl border border-white bg-white object-cover shadow-sm"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-indigo-700">
                      <Sparkles className="h-4 w-4" />
                      Step 4 · 실전 지문 적용 &amp; 내 교재(교과서·올림포스) 사진 OCR
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                      {unit.practiceMission}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-3">
                    <span className="text-xs font-bold text-slate-800">
                      실전 적용 지문 (직접 편집 · 내 교재 붙여넣기 가능)
                    </span>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {progress.customPassage && (
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateProgress({ customPassage: undefined });
                            setOcrFeedback(null);
                          }}
                          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
                        >
                          기본 연습 지문 복원
                        </button>
                      )}

                      <button
                        type="button"
                        disabled={isExtractingOcr}
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
                      >
                        {isExtractingOcr ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            지문 추출 중...
                          </>
                        ) : (
                          <>
                            <Camera className="h-3.5 w-3.5" />
                            내 교재 사진 OCR
                          </>
                        )}
                      </button>

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleOcrUpload}
                        className="hidden"
                        aria-label="내 교재 사진 업로드"
                      />
                    </div>
                  </div>

                  {ocrFeedback && (
                    <div
                      className={`mx-4 mt-3 rounded-xl border px-3 py-2 text-xs ${
                        ocrFeedback.type === 'error'
                          ? 'border-rose-200 bg-rose-50 text-rose-700'
                          : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {ocrFeedback.text}
                    </div>
                  )}

                  <div className="p-4">
                    <textarea
                      value={activePassage}
                      onChange={(e) => onUpdateProgress({ customPassage: e.target.value })}
                      rows={8}
                      spellCheck={false}
                      className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-[15px] leading-[1.8] text-slate-800 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
                    />

                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleAskAi(unit.practiceGuideQuestion, 'socratic')}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 px-3.5 py-2 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100"
                      >
                        <Bot className="h-4 w-4" />
                        AI 튜터와 이 지문 코칭 시작
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleAskAi(
                            '이 지문으로 광교고 고2 내신 대비 변형 문제(어법 또는 서술형 영작) 1문제 출제해줘!',
                            'socratic'
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                        내신 변형 문제 1개 풀기
                      </button>
                    </div>
                  </div>
                </div>

                {/* Mastery Completion Box */}
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 sm:p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src="/images/ain/quiz-cheer.jpg"
                        alt="단원 완료를 축하하는 아인이 일러스트"
                        className="h-14 w-14 shrink-0 rounded-xl border border-white bg-white object-cover shadow-sm"
                      />
                      <div>
                        <h3 className="text-sm font-bold text-emerald-950">
                          {progress.completed
                            ? `${unit.code} 마스터 완료! 잘했어 아인아!`
                            : '이번 단원 핵심을 다 익혔나요?'}
                        </h3>
                        <p className="mt-0.5 text-xs text-emerald-800">
                          {progress.completed
                            ? '완료 기록이 저장되었어. 다음 단원으로 바로 이어서 공부해 보자!'
                            : '완료 버튼을 누르면 진도율에 반영되고 다음 단원으로 넘어갈 수 있어.'}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {!progress.completed && (
                        <button
                          type="button"
                          onClick={handleCompleteUnit}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          단원 마스터 완료
                        </button>
                      )}

                      {nextUnit ? (
                        <button
                          type="button"
                          onClick={() => {
                            if (!progress.completed) handleCompleteUnit();
                            onSelectUnit(nextUnit.id);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700"
                        >
                          다음 단원 ({nextUnit.code})
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            if (!progress.completed) handleCompleteUnit();
                            onBackToDashboard();
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700"
                        >
                          전체 로드맵으로 돌아가기
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* RIGHT: Context-Aware AI Tutor */}
        <div
          className={`h-full min-h-0 lg:col-span-5 ${
            mobilePane === 'ai' ? 'block' : 'hidden lg:block'
          }`}
        >
          <UnitAiTutor
            messages={messages}
            currentStep={currentStep}
            tutorStyle={tutorStyle}
            model={model}
            isSending={isSending}
            errorMessage={chatError}
            unitCode={unit.code}
            onTutorStyleChange={onTutorStyleChange}
            onModelChange={onModelChange}
            onSendMessage={(text) => onSendMessage(text, currentStep, activePassage)}
            onResetChat={onResetChat}
            onDismissError={onDismissError}
          />
        </div>
      </div>
    </div>
  );
}
