'use client';

import { useRef, useState } from 'react';
import {
  Camera,
  FileText,
  Loader2,
  Sparkles,
  Trash2,
  Zap,
  Brain,
  AlertCircle,
  CheckCircle2,
  X,
} from 'lucide-react';
import { SAMPLE_PASSAGE, STUDY_MODES } from '@/lib/constants';
import type { GeminiModel, StudyMode } from '@/types/study';

interface PassagePanelProps {
  passage: string;
  mode: StudyMode;
  model: GeminiModel;
  onPassageChange: (value: string) => void;
  onModeChange: (mode: StudyMode) => void;
  onModelChange: (model: GeminiModel) => void;
}

export function PassagePanel({
  passage,
  mode,
  model,
  onPassageChange,
  onModeChange,
  onModelChange,
}: PassagePanelProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [ocrStatus, setOcrStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const wordCount = passage.trim() ? passage.trim().split(/\s+/).length : 0;
  const activeModeInfo = STUDY_MODES.find((item) => item.id === mode);

  const handleLoadSample = () => {
    onPassageChange(SAMPLE_PASSAGE);
    setOcrStatus({
      type: 'success',
      message: '고2 모의고사 샘플 지문을 불러왔어요.',
    });
  };

  const handleImageChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Reset input so selecting the same file again still triggers onChange
    event.target.value = '';
    if (!file) return;

    setIsExtracting(true);
    setOcrStatus(null);

    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await fetch('/api/ocr', {
        method: 'POST',
        body: formData,
      });

      const data = (await response.json()) as { text?: string; error?: string };

      if (!response.ok || !data.text) {
        throw new Error(data.error || '지문 추출에 실패했습니다.');
      }

      onPassageChange(data.text);
      setOcrStatus({
        type: 'success',
        message: '사진에서 영어 지문을 깔끔하게 추출했어요!',
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : '사진 처리 중 오류가 발생했습니다.';
      setOcrStatus({ type: 'error', message });
    } finally {
      setIsExtracting(false);
    }
  };

  return (
    <section
      aria-label="영어 지문 및 학습 설정"
      className="flex h-full min-h-0 flex-col bg-slate-50/70"
    >
      <div className="flex flex-1 min-h-0 flex-col gap-4 overflow-y-auto p-4 sm:p-5">
        {/* Ain OCR Welcome Strip */}
        <div className="flex items-center gap-3.5 rounded-2xl border border-indigo-100 bg-white p-3 shadow-sm">
          <img
            src="/images/ain/ocr-notebook.jpg"
            alt="교재 사진을 찍어 공부하는 아인이 일러스트"
            className="h-16 w-20 shrink-0 rounded-xl border border-slate-100 object-cover"
          />
          <div className="min-w-0">
            <p className="text-xs font-bold text-indigo-700">아인이의 지문 · 사진 질문실</p>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
              학교 프린트나 교과서·올림포스 지문을 사진으로 찍어 올리면 바로 텍스트로 옮겨서 AI 튜터와 공부할 수 있어!
            </p>
          </div>
        </div>

        {/* Passage Card */}
        <div className="flex flex-1 min-h-[260px] flex-col rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-3">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-indigo-600" />
              <h2 className="text-sm font-bold text-slate-900">영어 지문</h2>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                {wordCount} words
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleLoadSample}
                disabled={isExtracting}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 disabled:opacity-50"
              >
                <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                샘플 지문 넣기
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isExtracting}
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
              >
                {isExtracting ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    지문 추출 중...
                  </>
                ) : (
                  <>
                    <Camera className="h-3.5 w-3.5" />
                    문제집 사진 OCR
                  </>
                )}
              </button>

              {passage.trim().length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onPassageChange('');
                    setOcrStatus(null);
                  }}
                  disabled={isExtracting}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-1.5 text-slate-400 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50"
                  title="지문 비우기"
                  aria-label="지문 비우기"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="hidden"
                aria-label="문제집 사진 업로드"
              />
            </div>
          </div>

          {ocrStatus && (
            <div
              role={ocrStatus.type === 'error' ? 'alert' : 'status'}
              className={`mx-4 mt-3 flex items-start justify-between gap-2 rounded-xl border px-3 py-2 text-xs ${
                ocrStatus.type === 'error'
                  ? 'border-rose-200 bg-rose-50 text-rose-700'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-700'
              }`}
            >
              <div className="flex items-start gap-2">
                {ocrStatus.type === 'error' ? (
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                ) : (
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                )}
                <span>{ocrStatus.message}</span>
              </div>
              <button
                type="button"
                onClick={() => setOcrStatus(null)}
                className="rounded p-0.5 opacity-70 hover:opacity-100"
                aria-label="알림 닫기"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <div className="relative flex flex-1 flex-col p-4">
            <textarea
              value={passage}
              onChange={(e) => onPassageChange(e.target.value)}
              placeholder="영어 지문을 여기에 붙여넣거나, 위 '문제집 사진 OCR' 버튼으로 교재를 찍어 올려 보세요.&#10;&#10;처음이시라면 '샘플 지문 넣기'로 바로 테스트해 볼 수 있어요!"
              spellCheck={false}
              className="min-h-[190px] w-full flex-1 resize-none rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 text-[15px] leading-[1.75] text-slate-800 placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>

        {/* Study Mode & Model Settings */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          {/* 3 Study Modes */}
          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                학습 모드 선택
              </span>
              {activeModeInfo && (
                <span className="text-[11px] font-medium text-indigo-600">
                  {activeModeInfo.label} 활성화
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {STUDY_MODES.map((item) => {
                const isSelected = item.id === mode;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onModeChange(item.id)}
                    aria-pressed={isSelected}
                    className={`flex flex-col items-start rounded-xl border p-3 text-left transition ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-50/80 ring-2 ring-indigo-100'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`text-xs font-bold ${
                        isSelected ? 'text-indigo-700' : 'text-slate-800'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span
                      className={`mt-1 text-[11px] leading-snug ${
                        isSelected ? 'text-indigo-600/90' : 'text-slate-500'
                      }`}
                    >
                      {item.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>

            {activeModeInfo && (
              <p className="mt-2 text-xs text-slate-500">
                {activeModeInfo.description}
              </p>
            )}
          </div>

          <hr className="border-slate-100" />

          {/* Model Toggle Switch */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                튜터 추론 모델
              </span>
              <p className="mt-0.5 text-[11px] text-slate-500">
                일반 학습은 빠른 모델, 고난도 빈칸·어법은 심화 모델을 추천해요.
              </p>
            </div>

            <div
              role="group"
              aria-label="AI 모델 선택"
              className="inline-flex shrink-0 rounded-xl border border-slate-200 bg-slate-100 p-1"
            >
              <button
                type="button"
                onClick={() => onModelChange('gemini-2.5-flash')}
                aria-pressed={model === 'gemini-2.5-flash'}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  model === 'gemini-2.5-flash'
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Zap className="h-3.5 w-3.5" />
                <span>2.5 Flash</span>
                <span className="hidden text-[10px] font-normal opacity-75 sm:inline">
                  빠른 대화
                </span>
              </button>

              <button
                type="button"
                onClick={() => onModelChange('gemini-2.5-pro')}
                aria-pressed={model === 'gemini-2.5-pro'}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  model === 'gemini-2.5-pro'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Brain className="h-3.5 w-3.5" />
                <span>2.5 Pro</span>
                <span className="hidden text-[10px] font-normal opacity-80 sm:inline">
                  고난도
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
