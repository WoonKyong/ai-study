'use client';

import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  AlertCircle,
  Bot,
  GraduationCap,
  RotateCcw,
  SendHorizontal,
  Sparkles,
  User,
} from 'lucide-react';
import { QUICK_QUESTIONS, STUDY_MODES } from '@/lib/constants';
import type { ChatMessage, GeminiModel, StudyMode } from '@/types/study';

interface ChatPanelProps {
  messages: ChatMessage[];
  mode: StudyMode;
  model: GeminiModel;
  hasPassage: boolean;
  isSending: boolean;
  errorMessage: string | null;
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

export function ChatPanel({
  messages,
  mode,
  model,
  hasPassage,
  isSending,
  errorMessage,
  onSendMessage,
  onResetChat,
  onDismissError,
}: ChatPanelProps) {
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const activeModeLabel =
    STUDY_MODES.find((item) => item.id === mode)?.label ?? '문제 풀이';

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
    // Prevent premature submission while composing Korean IME characters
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
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
  };

  return (
    <section
      aria-label="소크라테스식 AI 튜터 채팅"
      className="flex h-full min-h-0 flex-col bg-white"
    >
      {/* Chat Header */}
      <div className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
            <GraduationCap className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h2 className="text-sm font-bold text-slate-900">AI 튜터</h2>
              <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                {activeModeLabel}
              </span>
              <span className="hidden rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 sm:inline-block">
                {model === 'gemini-2.5-pro' ? '2.5 Pro' : '2.5 Flash'}
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              정답 대신 질문으로 스스로 풀 수 있게 도와줘요
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onResetChat}
          disabled={isSending}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50"
          title="대화 초기화"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          대화 초기화
        </button>
      </div>

      {/* Message List */}
      <div className="flex-1 min-h-0 space-y-4 overflow-y-auto bg-slate-50/40 px-4 py-4 sm:px-5">
        {!hasPassage && (
          <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 px-3.5 py-2.5 text-xs text-indigo-800">
            <strong>Tip:</strong> 영어 지문을 먼저 입력하거나 <strong>샘플 지문 넣기</strong>를 누르면 지문 내용에 맞춰 훨씬 정확하게 힌트를 줄 수 있어요.
          </div>
        )}

        {messages.map((message) => {
          const isUser = message.role === 'user';
          const { cleanContent, diagnoses } = isUser
            ? { cleanContent: message.content, diagnoses: [] }
            : extractDiagnosis(message.content);

          return (
            <div
              key={message.id}
              className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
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
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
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
                        p: ({ children }) => (
                          <p className="leading-relaxed last:mb-0">{children}</p>
                        ),
                        strong: ({ children }) => (
                          <strong className="font-bold text-slate-900">{children}</strong>
                        ),
                        ul: ({ children }) => (
                          <ul className="list-disc space-y-1 pl-4">{children}</ul>
                        ),
                        ol: ({ children }) => (
                          <ol className="list-decimal space-y-1 pl-4">{children}</ol>
                        ),
                        li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                        blockquote: ({ children }) => (
                          <blockquote className="border-l-2 border-indigo-300 bg-indigo-50/40 py-1 pl-3 italic text-slate-700">
                            {children}
                          </blockquote>
                        ),
                        code: ({ children }) => (
                          <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[13px] text-indigo-700">
                            {children}
                          </code>
                        ),
                      }}
                    >
                      {cleanContent}
                    </ReactMarkdown>

                    {diagnoses.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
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
          <div className="flex items-start gap-2.5">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-indigo-100 bg-indigo-50 text-indigo-600">
              <Bot className="h-3.5 w-3.5" />
            </div>
            <div className="rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400 [animation-delay:-0.3s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400 [animation-delay:-0.15s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400" />
                <span className="ml-1.5 text-xs font-medium text-slate-500">
                  힌트를 생각하고 있어...
                </span>
              </div>
            </div>
          </div>
        )}

        {errorMessage && (
          <div
            role="alert"
            className="flex items-start justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700"
          >
            <div className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
            <button
              type="button"
              onClick={onDismissError}
              className="shrink-0 font-semibold underline hover:text-rose-900"
            >
              닫기
            </button>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Quick Questions + Composer */}
      <div className="shrink-0 border-t border-slate-200 bg-white px-4 pt-3 pb-safe sm:px-5">
        {/* Quick Question Chips */}
        <div className="mb-2.5 flex gap-1.5 overflow-x-auto pb-1">
          {QUICK_QUESTIONS.map((question) => (
            <button
              key={question}
              type="button"
              disabled={isSending}
              onClick={() => onSendMessage(question)}
              className="shrink-0 rounded-full border border-indigo-200/80 bg-indigo-50/70 px-3 py-1.5 text-xs font-medium text-indigo-700 transition hover:border-indigo-300 hover:bg-indigo-100 active:scale-[0.98] disabled:opacity-50"
            >
              {question}
            </button>
          ))}
        </div>

        {/* Input Row */}
        <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2 focus-within:border-indigo-400 focus-within:bg-white focus-within:ring-2 focus-within:ring-indigo-100">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            disabled={isSending}
            placeholder="모르는 문장이나 내 생각을 편하게 입력해 봐..."
            className="max-h-32 min-h-[36px] flex-1 resize-none bg-transparent px-2 py-1.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none disabled:opacity-60"
          />
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSending || !input.trim()}
            aria-label="메시지 보내기"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm transition hover:bg-indigo-700 active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <SendHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
