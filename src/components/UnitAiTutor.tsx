'use client';

import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  AlertCircle,
  Bot,
  Brain,
  Lightbulb,
  MessageCircleQuestion,
  RotateCcw,
  SendHorizontal,
  Sparkles,
  User,
  Zap,
} from 'lucide-react';
import type { ChatMessage, GeminiModel } from '@/types/study';
import type { StudyStep, TutorStyle } from '@/types/curriculum';

interface UnitAiTutorProps {
  messages: ChatMessage[];
  currentStep: StudyStep;
  tutorStyle: TutorStyle;
  model: GeminiModel;
  isSending: boolean;
  errorMessage: string | null;
  unitCode: string;
  onTutorStyleChange: (style: TutorStyle) => void;
  onModelChange: (model: GeminiModel) => void;
  onSendMessage: (content: string) => void;
  onResetChat: () => void;
  onDismissError: () => void;
}

const DIAGNOSIS_REGEX = /\[진단:\s*(어휘 부족|구문 해석 오류|논리적 비약)\]/g;

function extractDiagnosis(content: string): {
  cleanContent: string;
  diagnoses: string[];
} {
  const diagnoses: string[] = [];
  const cleanContent = content
    .replace(DIAGNOSIS_REGEX, (_, label: string) => {
      if (!diagnoses.includes(label)) {
        diagnoses.push(label);
      }
      return '';
    })
    .trim();

  return { cleanContent, diagnoses };
}

function getDiagnosisBadgeStyle(label: string): string {
  switch (label) {
    case '어휘 부족':
      return 'border-amber-200 bg-amber-50 text-amber-800';
    case '구문 해석 오류':
      return 'border-sky-200 bg-sky-50 text-sky-800';
    case '논리적 비약':
      return 'border-violet-200 bg-violet-50 text-violet-800';
    default:
      return 'border-indigo-200 bg-indigo-50 text-indigo-800';
  }
}

function getStepQuickChips(step: StudyStep): string[] {
  switch (step) {
    case 1:
      return [
        '이 단원 핵심 개념을 비유로 아주 쉽게 설명해줘',
        '광교고 내신에서 이 개념 함정으로 어떻게 나와?',
        '이해했는지 확인 질문 1개만 내줘',
      ];
    case 2:
      return [
        '예문에서 주어와 본동사 찾는 법 도와줘',
        '비슷한 연습 예문 1개 더 만들어서 질문해줘',
        '이 구문 서술형 영작할 때 주의할 점이 뭐야?',
      ];
    case 3:
      return [
        '방금 푼 퀴즈 개념이 헷갈려, 쉽게 다시 짚어줘',
        '내가 자주 틀리는 포인트 확인 문제 1개 내줘',
        '이 단원 핵심 공식 한 줄로 정리해줘',
      ];
    case 4:
      return [
        '이 지문에서 이번 단원 핵심 구문 찾아줘',
        '가장 어려운 문장 구문 분석 도와줘',
        '광교고 내신 대비 변형 문제 1개 내줘',
      ];
  }
}

export function UnitAiTutor({
  messages,
  currentStep,
  tutorStyle,
  model,
  isSending,
  errorMessage,
  unitCode,
  onTutorStyleChange,
  onModelChange,
  onSendMessage,
  onResetChat,
  onDismissError,
}: UnitAiTutorProps) {
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const quickChips = getStepQuickChips(currentStep);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  const handleSubmit = () => {
    const trimmed = input.trim();
    if (!trimmed || isSending) return;
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    onSendMessage(trimmed);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSubmit();
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(event.target.value);
    const el = event.target;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
  };

  return (
    <aside
      aria-label="단원 맞춤 AI 튜터"
      className="flex h-full min-h-0 flex-col bg-white"
    >
      {/* Tutor Controls Header */}
      <div className="shrink-0 space-y-2.5 border-b border-slate-200 bg-white px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
              <Bot className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-sm font-bold text-slate-900">AI 학습 도우미</h2>
                <span className="rounded-md bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700">
                  {unitCode} · Step {currentStep}
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                현재 공부 중인 단원 개념에 맞춰 도와줘요
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onResetChat}
            disabled={isSending}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50"
            title="이 단원 대화 초기화"
          >
            <RotateCcw className="h-3 w-3" />
            초기화
          </button>
        </div>

        {/* Style & Model compact row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            role="group"
            aria-label="AI 설명 방식 선택"
            className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5"
          >
            <button
              type="button"
              onClick={() => onTutorStyleChange('socratic')}
              aria-pressed={tutorStyle === 'socratic'}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                tutorStyle === 'socratic'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MessageCircleQuestion className="h-3 w-3" />
              소크라테스 힌트
            </button>
            <button
              type="button"
              onClick={() => onTutorStyleChange('concept')}
              aria-pressed={tutorStyle === 'concept'}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                tutorStyle === 'concept'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Lightbulb className="h-3 w-3" />
              개념 쉽게 설명
            </button>
          </div>

          <div
            role="group"
            aria-label="AI 모델 선택"
            className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5"
          >
            <button
              type="button"
              onClick={() => onModelChange('gemini-2.5-flash')}
              aria-pressed={model === 'gemini-2.5-flash'}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                model === 'gemini-2.5-flash'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Zap className="h-3 w-3" />
              Flash
            </button>
            <button
              type="button"
              onClick={() => onModelChange('gemini-2.5-pro')}
              aria-pressed={model === 'gemini-2.5-pro'}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                model === 'gemini-2.5-pro'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Brain className="h-3 w-3" />
              Pro
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 min-h-0 space-y-3.5 overflow-y-auto bg-slate-50/50 px-4 py-4">
        {messages.map((message) => {
          const isUser = message.role === 'user';
          const { cleanContent, diagnoses } = isUser
            ? { cleanContent: message.content, diagnoses: [] }
            : extractDiagnosis(message.content);

          return (
            <div
              key={message.id}
              className={`flex items-start gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {isUser ? (
                <img
                  src="/images/ain/avatar-profile.jpg"
                  alt="아인이"
                  className="h-7 w-7 shrink-0 rounded-full border border-indigo-200 object-cover shadow-sm"
                />
              ) : (
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-indigo-100 bg-indigo-50 text-indigo-600">
                  <Bot className="h-3.5 w-3.5" />
                </div>
              )}

              <div
                className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed shadow-sm ${
                  isUser
                    ? 'rounded-tr-sm bg-indigo-600 text-white'
                    : 'rounded-tl-sm border border-slate-200/90 bg-white text-slate-800'
                }`}
              >
                {isUser ? (
                  <p className="whitespace-pre-wrap break-words">{cleanContent}</p>
                ) : (
                  <div className="space-y-2 break-words">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        p: ({ children }) => <p className="leading-relaxed last:mb-0">{children}</p>,
                        strong: ({ children }) => (
                          <strong className="font-bold text-slate-900">{children}</strong>
                        ),
                        ul: ({ children }) => <ul className="list-disc space-y-1 pl-4">{children}</ul>,
                        ol: ({ children }) => <ol className="list-decimal space-y-1 pl-4">{children}</ol>,
                        blockquote: ({ children }) => (
                          <blockquote className="border-l-2 border-indigo-300 bg-indigo-50/40 py-1 pl-3 italic text-slate-700">
                            {children}
                          </blockquote>
                        ),
                        code: ({ children }) => (
                          <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-indigo-700">
                            {children}
                          </code>
                        ),
                      }}
                    >
                      {cleanContent}
                    </ReactMarkdown>

                    {diagnoses.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1.5">
                        {diagnoses.map((label) => (
                          <span
                            key={label}
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold ${getDiagnosisBadgeStyle(label)}`}
                          >
                            <Sparkles className="h-3 w-3" />
                            진단: {label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isSending && (
          <div className="flex items-start gap-2">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-indigo-100 bg-indigo-50 text-indigo-600">
              <Bot className="h-3.5 w-3.5" />
            </div>
            <div className="rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-3.5 py-2.5 shadow-sm">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-400 [animation-delay:-0.3s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-400 [animation-delay:-0.15s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-400" />
                <span className="ml-1 text-xs font-medium text-slate-500">
                  답변을 준비하고 있어...
                </span>
              </div>
            </div>
          </div>
        )}

        {errorMessage && (
          <div
            role="alert"
            className="flex items-start justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700"
          >
            <div className="flex items-start gap-1.5">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>{errorMessage}</span>
            </div>
            <button
              type="button"
              onClick={onDismissError}
              className="shrink-0 font-semibold underline"
            >
              닫기
            </button>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Step-Aware Quick Chips + Input */}
      <div className="shrink-0 border-t border-slate-200 bg-white px-3.5 pt-2.5 pb-safe">
        <div className="mb-2 flex gap-1.5 overflow-x-auto pb-1">
          {quickChips.map((chip) => (
            <button
              key={chip}
              type="button"
              disabled={isSending}
              onClick={() => onSendMessage(chip)}
              className="shrink-0 rounded-full border border-indigo-200/80 bg-indigo-50/70 px-2.5 py-1 text-[11px] font-medium text-indigo-700 transition hover:border-indigo-300 hover:bg-indigo-100 disabled:opacity-50"
            >
              {chip}
            </button>
          ))}
        </div>

        <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-1.5 focus-within:border-indigo-400 focus-within:bg-white focus-within:ring-2 focus-within:ring-indigo-100">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            disabled={isSending}
            placeholder="이해가 안 되는 개념이나 문장을 물어봐..."
            className="max-h-28 min-h-[34px] flex-1 resize-none bg-transparent px-2 py-1 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none disabled:opacity-60"
          />
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSending || !input.trim()}
            aria-label="질문 보내기"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm transition hover:bg-indigo-700 active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <SendHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
