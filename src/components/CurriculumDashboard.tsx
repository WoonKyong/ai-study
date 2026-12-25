'use client';

import { useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Camera,
  CheckCircle2,
  Clock,
  Cloud,
  ExternalLink,
  Laptop,
  LogIn,
  Play,
  Smartphone,
  Sparkles,
  Tablet,
} from 'lucide-react';
import {
  ALL_UNITS,
  TRACKS,
  getTrackMeta,
  getUnitById,
  getUnitsByTrack,
} from '@/data/curriculum';
import type {
  MainTab,
  TrackId,
  UnitProgress,
} from '@/types/curriculum';

interface CurriculumDashboardProps {
  activeTab: MainTab;
  progressByUnit: Record<string, UnitProgress>;
  lastUnitId: string | null;
  user: User | null;
  isSigningIn: boolean;
  authNotice: { message: string; standaloneUrl?: string } | null;
  onSignIn: () => void;
  onDismissAuthNotice: () => void;
  onTabChange: (tab: MainTab) => void;
  onSelectUnit: (unitId: string) => void;
}

export function CurriculumDashboard({
  activeTab,
  progressByUnit,
  lastUnitId,
  user,
  isSigningIn,
  authNotice,
  onSignIn,
  onDismissAuthNotice,
  onTabChange,
  onSelectUnit,
}: CurriculumDashboardProps) {
  const [textbookTrack, setTextbookTrack] = useState<TrackId>('textbook-1');
  const [olympusTrack, setOlympusTrack] = useState<TrackId>('olympus-1');

  const textbookUnitsAll = [
    ...getUnitsByTrack('textbook-1'),
    ...getUnitsByTrack('textbook-2'),
  ];
  const olympusUnitsAll = [
    ...getUnitsByTrack('olympus-1'),
    ...getUnitsByTrack('olympus-2'),
  ];

  const textbookCompleted = textbookUnitsAll.filter(
    (u) => progressByUnit[u.id]?.completed
  ).length;
  const olympusCompleted = olympusUnitsAll.filter(
    (u) => progressByUnit[u.id]?.completed
  ).length;
  const totalCompleted = textbookCompleted + olympusCompleted;
  const overallPercent = Math.round((totalCompleted / ALL_UNITS.length) * 100);

  // Pick recommended unit (last studied if incomplete, else first incomplete unit)
  const lastUnit = lastUnitId ? getUnitById(lastUnitId) : undefined;
  const recommendedUnit =
    (lastUnit && !progressByUnit[lastUnit.id]?.completed ? lastUnit : undefined) ??
    ALL_UNITS.find((u) => !progressByUnit[u.id]?.completed) ??
    ALL_UNITS[0];
  const recommendedTrack = getTrackMeta(recommendedUnit.trackId);
  const recommendedProgress = progressByUnit[recommendedUnit.id];

  const visibleTrackId: TrackId =
    activeTab === 'textbook' ? textbookTrack : olympusTrack;
  const visibleTrack = getTrackMeta(visibleTrackId);
  const visibleUnits = getUnitsByTrack(visibleTrackId);

  const subTracks = TRACKS.filter(
    (t) => t.group === (activeTab === 'textbook' ? 'textbook' : 'olympus')
  );

  return (
    <div className="flex-1 min-h-0 overflow-y-auto bg-slate-50">
      <div className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6 sm:py-6">
        {/* Cross-Device Google Sync Banner */}
        {authNotice && (
          <div
            role="alert"
            className="flex flex-col gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900 sm:flex-row sm:items-center sm:justify-between"
          >
            <span>{authNotice.message}</span>
            <div className="flex shrink-0 items-center gap-2">
              {authNotice.standaloneUrl && (
                <a
                  href={authNotice.standaloneUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-amber-600 px-3 py-1.5 font-bold text-white hover:bg-amber-700"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open in Browser to Sign In
                </a>
              )}
              <button
                type="button"
                onClick={onDismissAuthNotice}
                className="font-semibold underline"
              >
                닫기
              </button>
            </div>
          </div>
        )}

        {user ? (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-xs text-emerald-900">
            <div className="flex items-center gap-2">
              <Cloud className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                <strong>{user.displayName || user.email}</strong> 계정으로 PC · 폰 · 태블릿 학습 진도와 AI 대화가 실시간 동기화되고 있어요.
              </span>
            </div>
            <div className="hidden items-center gap-1.5 text-emerald-600 sm:flex">
              <Laptop className="h-3.5 w-3.5" />
              <Tablet className="h-3.5 w-3.5" />
              <Smartphone className="h-3.5 w-3.5" />
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5 rounded-2xl border border-indigo-200/80 bg-indigo-50/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5 text-xs text-indigo-900">
              <div className="flex shrink-0 items-center gap-1 rounded-lg bg-white px-2 py-1 text-indigo-600 shadow-sm">
                <Laptop className="h-3.5 w-3.5" />
                <Tablet className="h-3.5 w-3.5" />
                <Smartphone className="h-3.5 w-3.5" />
              </div>
              <span>
                <strong>PC · 폰 · 태블릿 자동 동기화:</strong> Google 로그인하면 어느 기기에서 공부해도 진도와 대화가 그대로 이어져요.
              </span>
            </div>
            <button
              type="button"
              onClick={onSignIn}
              disabled={isSigningIn}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
            >
              <LogIn className="h-3.5 w-3.5" />
              Google 로그인으로 동기화
            </button>
          </div>
        )}

        {/* Hero Progress & Continue Card */}
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-2xl border border-indigo-100 bg-indigo-50/40 shadow-sm sm:h-32 sm:w-44">
                <img
                  src="/images/ain/study-hero.jpg"
                  alt="책상에서 영어를 공부하는 아인이 일러스트"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  광교고 2학년 아인이 전용 완전학습
                </div>
                <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                  아인아, 오늘도 기본 개념부터 하나씩 정복해 보자!
                </h2>
                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                  각 단원은 <strong>① 기본 개념 → ② 구문 예문 → ③ 개념 퀴즈 통과 → ④ 실전 지문 &amp; OCR</strong> 4단계로 구성되어 있고, 막히는 순간 바로 AI 튜터에게 물어볼 수 있어.
                </p>
              </div>
            </div>

            {/* Continue CTA */}
            <div className="flex shrink-0 flex-col gap-2 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 lg:w-72">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                {recommendedProgress ? '이어서 공부하기' : '추천 첫 단원'}
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  {recommendedTrack?.shortTitle} · {recommendedUnit.code}
                </p>
                <p className="mt-0.5 truncate text-sm font-bold text-slate-900">
                  {recommendedUnit.title}
                </p>
                <p className="truncate text-xs text-slate-600">
                  {recommendedUnit.koreanTitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectUnit(recommendedUnit.id)}
                className="mt-1 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.99]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                {recommendedProgress
                  ? `Step ${recommendedProgress.highestStep}부터 이어서 시작`
                  : '1단계 개념부터 시작하기'}
              </button>
            </div>
          </div>

          {/* Progress Bars */}
          <div className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-50 px-3.5 py-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-600">전체 마스터 진도</span>
                <span className="font-bold text-indigo-700">{overallPercent}%</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all"
                  style={{ width: `${overallPercent}%` }}
                />
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 px-3.5 py-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-600">교과서 (YBM 영어 I·II)</span>
                <span className="font-bold text-slate-800">
                  {textbookCompleted} / {textbookUnitsAll.length}
                </span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all"
                  style={{
                    width: `${Math.round((textbookCompleted / textbookUnitsAll.length) * 100)}%`,
                  }}
                />
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 px-3.5 py-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-600">부교재 (EBS 올림포스 1·2)</span>
                <span className="font-bold text-slate-800">
                  {olympusCompleted} / {olympusUnitsAll.length}
                </span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-violet-500 transition-all"
                  style={{
                    width: `${Math.round((olympusCompleted / olympusUnitsAll.length) * 100)}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Main 3 Track Tabs */}
        <div
          role="tablist"
          aria-label="학습 트랙 선택"
          className="grid grid-cols-1 gap-2 sm:grid-cols-3"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'textbook'}
            onClick={() => onTabChange('textbook')}
            className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition ${
              activeTab === 'textbook'
                ? 'border-indigo-500 bg-white ring-2 ring-indigo-100 shadow-sm'
                : 'border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white'
            }`}
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                activeTab === 'textbook'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              <BookOpen className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900">
                교과서 · YBM 영어 I·II
              </p>
              <p className="truncate text-xs text-slate-500">
                박준언 1~5과 핵심 문법·서술형 (10단원)
              </p>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'olympus'}
            onClick={() => onTabChange('olympus')}
            className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition ${
              activeTab === 'olympus'
                ? 'border-indigo-500 bg-white ring-2 ring-indigo-100 shadow-sm'
                : 'border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white'
            }`}
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                activeTab === 'olympus'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              <BookMarked className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900">
                부교재 · EBS 올림포스 1·2
              </p>
              <p className="truncate text-xs text-slate-500">
                2022 개정 독해 기본 유형 완전 정복 (16단원)
              </p>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'free-study'}
            onClick={() => onTabChange('free-study')}
            className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition ${
              activeTab === 'free-study'
                ? 'border-indigo-500 bg-white ring-2 ring-indigo-100 shadow-sm'
                : 'border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white'
            }`}
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                activeTab === 'free-study'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              <Camera className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900">
                내 지문 · 사진 질문실
              </p>
              <p className="truncate text-xs text-slate-500">
                교재·프린트 사진 OCR &amp; 자유 AI 튜터
              </p>
            </div>
          </button>
        </div>

        {/* Sub-track Selector + Unit Cards Grid */}
        {activeTab !== 'free-study' && (
          <section className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-slate-900">
                    {visibleTrack?.title}
                  </h3>
                  <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                    {visibleTrack?.badge}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-500">{visibleTrack?.subtitle}</p>
              </div>

              <div className="inline-flex shrink-0 rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
                {subTracks.map((sub) => {
                  const selected = sub.id === visibleTrackId;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() =>
                        activeTab === 'textbook'
                          ? setTextbookTrack(sub.id)
                          : setOlympusTrack(sub.id)
                      }
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                        selected
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      {sub.shortTitle}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {visibleUnits.map((unit) => {
                const prog = progressByUnit[unit.id];
                const completed = Boolean(prog?.completed);
                const started = Boolean(prog && prog.highestStep > 1);
                const stepCount = completed ? 4 : prog ? prog.highestStep - 1 : 0;

                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => onSelectUnit(unit.id)}
                    className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md ${
                      completed
                        ? 'border-emerald-200 bg-white hover:border-emerald-300'
                        : 'border-slate-200 bg-white hover:border-indigo-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="rounded-lg bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700">
                            {unit.code}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                            <Clock className="h-3 w-3" />
                            약 {unit.estimatedMinutes}분
                          </span>
                        </div>

                        {completed ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            마스터 완료
                          </span>
                        ) : started ? (
                          <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700">
                            Step {prog.highestStep}/4 진행 중
                          </span>
                        ) : (
                          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-500">
                            시작 전
                          </span>
                        )}
                      </div>

                      <h4 className="mt-2.5 text-sm font-bold text-slate-900 group-hover:text-indigo-700 sm:text-base">
                        {unit.title}
                      </h4>
                      <p className="mt-0.5 text-xs font-medium text-slate-600">
                        {unit.koreanTitle}
                      </p>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500">
                        {unit.summary}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                      <div className="flex flex-wrap gap-1">
                        {unit.keyTags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <div className="flex items-center gap-1" aria-label={`4단계 중 ${stepCount}단계 완료`}>
                          {[1, 2, 3, 4].map((dot) => (
                            <span
                              key={dot}
                              className={`h-1.5 w-3 rounded-full ${
                                dot <= stepCount
                                  ? completed
                                    ? 'bg-emerald-500'
                                    : 'bg-indigo-500'
                                  : 'bg-slate-200'
                              }`}
                            />
                          ))}
                        </div>
                        <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-600" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
