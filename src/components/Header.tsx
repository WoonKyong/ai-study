'use client';

import { useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowLeft,
  Cloud,
  CloudOff,
  Download,
  Loader2,
  LogIn,
  LogOut,
  PlusSquare,
  Share,
  Trophy,
  X,
} from 'lucide-react';
import { usePwaInstall } from '@/components/PwaManager';

interface HeaderProps {
  completedCount: number;
  totalCount: number;
  user: User | null;
  authLoading: boolean;
  isSigningIn: boolean;
  lastSyncedAt: number | null;
  activeUnitLabel?: string | null;
  onSignIn: () => void;
  onSignOut: () => void;
  onBackToDashboard?: () => void;
}

export function Header({
  completedCount,
  totalCount,
  user,
  authLoading,
  isSigningIn,
  lastSyncedAt,
  activeUnitLabel,
  onSignIn,
  onSignOut,
  onBackToDashboard,
}: HeaderProps) {
  const { canInstallNative, canShowIosGuide, isInstalled, triggerInstall } = usePwaInstall();
  const [showIosModal, setShowIosModal] = useState(false);

  const handleInstallClick = async () => {
    if (canInstallNative) {
      await triggerInstall();
    } else if (canShowIosGuide) {
      setShowIosModal(true);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between border-b border-slate-200 bg-white/95 px-3 backdrop-blur-sm sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          {activeUnitLabel && onBackToDashboard ? (
            <>
              <button
                type="button"
                onClick={onBackToDashboard}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>목차</span>
              </button>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-slate-900 sm:text-sm">
                  {activeUnitLabel}
                </p>
              </div>
            </>
          ) : (
            <>
              <img
                src="/images/ain/avatar-profile.jpg"
                alt="아인이 프로필 일러스트"
                className="h-9 w-9 shrink-0 rounded-full border-2 border-indigo-200 object-cover shadow-sm"
              />
              <div className="leading-tight">
                <h1 className="text-sm font-bold tracking-tight text-slate-900 sm:text-base">
                  아인이의 광교고 영어
                </h1>
                <p className="hidden text-[11px] font-medium text-slate-500 sm:block">
                  YBM 영어 I·II · EBS 올림포스 기본 1·2
                </p>
              </div>
            </>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
            <Trophy className="h-3.5 w-3.5 text-indigo-600" />
            {completedCount}/{totalCount}
          </span>

          {/* Google Sign-In / Sync Status */}
          {authLoading ? (
            <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs text-slate-500">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            </span>
          ) : user ? (
            <div className="flex items-center gap-1.5">
              <span
                title={`${user.email ?? user.displayName ?? 'Google 계정'} 실시간 기기 동기화 중`}
                className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700"
              >
                <Cloud className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">
                  {lastSyncedAt ? '동기화 완료' : '동기화 중'}
                </span>
              </span>
              <button
                type="button"
                onClick={onSignOut}
                title={`${user.email ?? ''} 로그아웃`}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden md:inline">로그아웃</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              disabled={isSigningIn}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.98] disabled:opacity-60"
            >
              {isSigningIn ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <LogIn className="h-3.5 w-3.5" />
              )}
              <span>Google 로그인</span>
            </button>
          )}

          {(canInstallNative || canShowIosGuide) && (
            <button
              type="button"
              onClick={handleInstallClick}
              className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 active:scale-[0.98]"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">앱 설치</span>
            </button>
          )}

          {isInstalled && !user && (
            <span className="hidden items-center gap-1 rounded-full bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-500 lg:inline-flex">
              <CloudOff className="h-3 w-3" />
              미연동
            </span>
          )}
        </div>
      </header>

      {showIosModal && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 p-4 backdrop-blur-[1px] sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
        >
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 id="ios-install-title" className="text-base font-bold text-slate-900">
                홈 화면에 앱 설치하기
              </h2>
              <button
                type="button"
                onClick={() => setShowIosModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                aria-label="닫기"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Safari 브라우저에서 홈 화면에 추가하면 앱처럼 전체 화면으로 편하게 공부할 수 있어요.
            </p>
            <ol className="mt-4 space-y-2.5 text-xs text-slate-700">
              <li className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2.5">
                <Share className="h-4 w-4 shrink-0 text-indigo-600" />
                <span>
                  1. 브라우저 하단의 <strong>공유</strong> 버튼을 탭하세요.
                </span>
              </li>
              <li className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2.5">
                <PlusSquare className="h-4 w-4 shrink-0 text-indigo-600" />
                <span>
                  2. 목록에서 <strong>홈 화면에 추가</strong>를 선택하세요.
                </span>
              </li>
            </ol>
            <button
              type="button"
              onClick={() => setShowIosModal(false)}
              className="mt-4 w-full rounded-xl bg-indigo-600 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700"
            >
              확인했어요
            </button>
          </div>
        </div>
      )}
    </>
  );
}
