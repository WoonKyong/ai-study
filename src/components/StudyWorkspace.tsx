'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { BookOpen, ExternalLink, MessageSquareText } from 'lucide-react';
import { Header } from '@/components/Header';
import { CurriculumDashboard } from '@/components/CurriculumDashboard';
import { UnitLearningView } from '@/components/UnitLearningView';
import { PassagePanel } from '@/components/PassagePanel';
import { ChatPanel } from '@/components/ChatPanel';
import {
  ALL_UNITS,
  getTrackMeta,
  getUnitById,
} from '@/data/curriculum';
import {
  DEFAULT_MODE,
  DEFAULT_MODEL,
  WELCOME_MESSAGE,
} from '@/lib/constants';
import {
  auth,
  signInWithGooglePopup,
  signOutFromGoogle,
} from '@/lib/firebase';
import {
  saveStudyProfile,
  saveUnitChat,
  saveUnitProgress,
  subscribeUserStudyData,
} from '@/lib/studySync';
import type { ChatMessage, GeminiModel, StudyMode } from '@/types/study';
import type {
  MainTab,
  StudyStep,
  TutorStyle,
  UnitContextPayload,
  UnitProgress,
} from '@/types/curriculum';

function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function createFreeWelcomeMessages(): ChatMessage[] {
  return [
    {
      id: 'welcome',
      role: 'assistant',
      content: WELCOME_MESSAGE,
      createdAt: Date.now(),
    },
  ];
}

function createUnitWelcomeMessages(unitCode: string, koreanTitle: string): ChatMessage[] {
  return [
    {
      id: `welcome-${unitCode}`,
      role: 'assistant',
      content: `안녕! **${unitCode} (${koreanTitle})** 공부 시작했구나!\n\n기본 개념이 헷갈리면 상단의 **개념 쉽게 설명**으로 편하게 물어보고, 지문이나 문제를 스스로 풀어보고 싶으면 **소크라테스 힌트**로 같이 단서를 찾아보자. 어느 부분부터 도와줄까?`,
      createdAt: Date.now(),
    },
  ];
}

function createDefaultProgress(): UnitProgress {
  return {
    highestStep: 1,
    quizPassed: false,
    quizBestScore: 0,
    completed: false,
    updatedAt: Date.now(),
  };
}

export function StudyWorkspace() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authNotice, setAuthNotice] = useState<{
    message: string;
    standaloneUrl?: string;
  } | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);

  const [activeTab, setActiveTab] = useState<MainTab>('textbook');
  const [activeUnitId, setActiveUnitId] = useState<string | null>(null);
  const [lastUnitId, setLastUnitId] = useState<string | null>(null);
  const [model, setModel] = useState<GeminiModel>(DEFAULT_MODEL);
  const [tutorStyle, setTutorStyle] = useState<TutorStyle>('socratic');
  const [progressByUnit, setProgressByUnit] = useState<Record<string, UnitProgress>>({});
  const [unitChats, setUnitChats] = useState<Record<string, ChatMessage[]>>({});

  // Free study (OCR & custom passage) state
  const [freePassage, setFreePassage] = useState('');
  const [freeMode, setFreeMode] = useState<StudyMode>(DEFAULT_MODE);
  const [freeMessages, setFreeMessages] = useState<ChatMessage[]>(() =>
    createFreeWelcomeMessages()
  );
  const [freeMobileTab, setFreeMobileTab] = useState<'passage' | 'tutor'>('passage');

  const [isSending, setIsSending] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  const profileDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const unitPassageDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Refs for latest profile state so debounced/save callbacks never read stale values
  const profileStateRef = useRef({
    activeTab,
    lastUnitId,
    model,
    tutorStyle,
    freePassage,
    freeMode,
    freeMessages,
  });
  profileStateRef.current = {
    activeTab,
    lastUnitId,
    model,
    tutorStyle,
    freePassage,
    freeMode,
    freeMessages,
  };

  // Gate all Firestore real-time subscriptions strictly inside onAuthStateChanged
  useEffect(() => {
    let unsubscribeFirestore: (() => void) | null = null;

    const unsubscribeAuth = onAuthStateChanged(auth, (firebaseUser) => {
      unsubscribeFirestore?.();
      unsubscribeFirestore = null;

      setUser(firebaseUser);
      setAuthLoading(false);

      if (!firebaseUser) {
        setLastSyncedAt(null);
        return;
      }

      setAuthNotice(null);
      unsubscribeFirestore = subscribeUserStudyData(firebaseUser.uid, {
        onProfile: (profile) => {
          setLastUnitId(profile.lastUnitId ?? null);
          setModel(profile.model);
          setTutorStyle(profile.tutorStyle);
          setFreePassage(profile.freePassage);
          setFreeMode(profile.freeMode);
          if (profile.freeMessages.length > 0) {
            setFreeMessages(profile.freeMessages);
          }
        },
        onProgressMap: (progressMap) => {
          setProgressByUnit(progressMap);
        },
        onUnitChatsMap: (chatsMap) => {
          setUnitChats(chatsMap);
        },
        onSyncedAt: (ts) => {
          setLastSyncedAt(ts);
        },
        onSyncError: (msg) => {
          setAuthNotice({ message: msg });
        },
      });
    });

    return () => {
      unsubscribeFirestore?.();
      unsubscribeAuth();
      if (profileDebounceRef.current) clearTimeout(profileDebounceRef.current);
      if (unitPassageDebounceRef.current) clearTimeout(unitPassageDebounceRef.current);
    };
  }, []);

  const persistProfileNow = useCallback(
    async (
      uid: string,
      overrides?: Partial<typeof profileStateRef.current>
    ) => {
      const merged = { ...profileStateRef.current, ...overrides };
      try {
        await saveStudyProfile(uid, {
          activeTab: merged.activeTab,
          lastUnitId: merged.lastUnitId ?? undefined,
          model: merged.model,
          tutorStyle: merged.tutorStyle,
          freePassage: merged.freePassage,
          freeMode: merged.freeMode,
          freeMessages: merged.freeMessages,
        });
        setLastSyncedAt(Date.now());
      } catch {
        setAuthNotice({ message: '프로필 클라우드 저장 중 오류가 발생했어요.' });
      }
    },
    []
  );

  const scheduleProfileSync = useCallback(
    (overrides?: Partial<typeof profileStateRef.current>) => {
      const currentUser = auth.currentUser;
      if (!currentUser) return;
      if (profileDebounceRef.current) clearTimeout(profileDebounceRef.current);
      profileDebounceRef.current = setTimeout(() => {
        void persistProfileNow(currentUser.uid, overrides);
      }, 500);
    },
    [persistProfileNow]
  );

  const ensureSignedIn = useCallback(async (): Promise<User | null> => {
    if (auth.currentUser) {
      return auth.currentUser;
    }

    setIsSigningIn(true);
    setAuthNotice(null);
    try {
      const result = await signInWithGooglePopup();
      if (result.user) {
        return result.user;
      }
      if (result.errorMessage) {
        setAuthNotice({
          message: result.errorMessage,
          standaloneUrl: result.needsExternalBrowser ? result.standaloneUrl : undefined,
        });
      }
      return null;
    } finally {
      setIsSigningIn(false);
    }
  }, []);

  const handleManualSignIn = useCallback(async () => {
    await ensureSignedIn();
  }, [ensureSignedIn]);

  const handleSignOut = useCallback(async () => {
    await signOutFromGoogle();
    setProgressByUnit({});
    setUnitChats({});
    setFreePassage('');
    setFreeMessages(createFreeWelcomeMessages());
    setLastUnitId(null);
    setActiveUnitId(null);
    setLastSyncedAt(null);
  }, []);

  const activeUnit = activeUnitId ? getUnitById(activeUnitId) : undefined;
  const completedCount = ALL_UNITS.filter((u) => progressByUnit[u.id]?.completed).length;

  const handleSelectUnit = useCallback(
    (unitId: string) => {
      setChatError(null);
      setActiveUnitId(unitId);
      setLastUnitId(unitId);
      scheduleProfileSync({ lastUnitId: unitId });
    },
    [scheduleProfileSync]
  );

  const handleTabChange = useCallback(
    (nextTab: MainTab) => {
      setActiveTab(nextTab);
      scheduleProfileSync({ activeTab: nextTab });
    },
    [scheduleProfileSync]
  );

  const handleModelChange = useCallback(
    (nextModel: GeminiModel) => {
      setModel(nextModel);
      scheduleProfileSync({ model: nextModel });
    },
    [scheduleProfileSync]
  );

  const handleTutorStyleChange = useCallback(
    (nextStyle: TutorStyle) => {
      setTutorStyle(nextStyle);
      scheduleProfileSync({ tutorStyle: nextStyle });
    },
    [scheduleProfileSync]
  );

  const handleUpdateUnitProgress = useCallback(
    async (unitId: string, patch: Partial<UnitProgress>) => {
      const isPassageOnlyEdit =
        Object.keys(patch).length === 1 && 'customPassage' in patch;

      const current = progressByUnit[unitId] ?? createDefaultProgress();
      const updated: UnitProgress = {
        ...current,
        ...patch,
        updatedAt: Date.now(),
      };

      // Update UI immediately
      setProgressByUnit((prev) => ({
        ...prev,
        [unitId]: updated,
      }));

      // Passage typing: debounce save if signed in (don't trigger login popup per keystroke)
      if (isPassageOnlyEdit) {
        const currentUser = auth.currentUser;
        if (!currentUser) return;
        if (unitPassageDebounceRef.current) {
          clearTimeout(unitPassageDebounceRef.current);
        }
        unitPassageDebounceRef.current = setTimeout(() => {
          void saveUnitProgress(currentUser.uid, unitId, updated).catch(() => {
            setAuthNotice({ message: '지문 동기화 저장 중 오류가 발생했어요.' });
          });
        }, 600);
        return;
      }

      // Milestone / quiz / step progress save: prompt Google Sign-In if signed out, then save to Firestore
      const signedInUser = await ensureSignedIn();
      if (!signedInUser) return;

      try {
        await saveUnitProgress(signedInUser.uid, unitId, updated);
        await persistProfileNow(signedInUser.uid, { lastUnitId: unitId });
      } catch {
        setAuthNotice({ message: '학습 진도를 클라우드에 저장하는 중 오류가 발생했어요.' });
      }
    },
    [ensureSignedIn, persistProfileNow, progressByUnit]
  );

  // Unit-context AI chat sender
  const handleSendUnitMessage = useCallback(
    async (
      content: string,
      step: StudyStep,
      activePassage: string,
      overrideStyle?: TutorStyle
    ) => {
      if (!activeUnit) return;
      const trimmed = content.trim();
      if (!trimmed || isSending) return;

      const styleToUse = overrideStyle ?? tutorStyle;
      setChatError(null);

      const existing =
        unitChats[activeUnit.id] ??
        createUnitWelcomeMessages(activeUnit.code, activeUnit.koreanTitle);

      const userMessage: ChatMessage = {
        id: generateId(),
        role: 'user',
        content: trimmed,
        createdAt: Date.now(),
      };

      const nextMessages = [...existing, userMessage];
      setUnitChats((prev) => ({ ...prev, [activeUnit.id]: nextMessages }));
      setIsSending(true);

      const trackMeta = getTrackMeta(activeUnit.trackId);
      const unitContext: UnitContextPayload = {
        unitId: activeUnit.id,
        trackLabel: trackMeta?.title ?? '광교고 고2 영어',
        code: activeUnit.code,
        title: activeUnit.title,
        koreanTitle: activeUnit.koreanTitle,
        currentStep: step,
        conceptSummary: activeUnit.conceptOverview,
        keyTags: activeUnit.keyTags,
      };

      const mappedMode: StudyMode =
        step === 2 ? 'syntax-analysis' : step === 4 ? 'school-exam' : 'problem-solving';

      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: nextMessages.map(({ role, content: text }) => ({
              role,
              content: text,
            })),
            passage: activePassage,
            mode: mappedMode,
            model,
            tutorStyle: styleToUse,
            unitContext,
          }),
        });

        const data = (await response.json()) as {
          reply?: string;
          model?: GeminiModel;
          error?: string;
        };

        if (!response.ok || !data.reply) {
          throw new Error(data.error || 'AI 튜터 응답을 가져오지 못했습니다.');
        }

        const assistantMessage: ChatMessage = {
          id: generateId(),
          role: 'assistant',
          content: data.reply,
          createdAt: Date.now(),
          model: data.model ?? model,
        };

        const finalMessages = [...nextMessages, assistantMessage];
        setUnitChats((prev) => ({
          ...prev,
          [activeUnit.id]: finalMessages,
        }));

        if (auth.currentUser) {
          void saveUnitChat(auth.currentUser.uid, activeUnit.id, finalMessages).catch(() => {
            setAuthNotice({ message: 'AI 대화 동기화 중 오류가 발생했어요.' });
          });
        }
      } catch (error) {
        setChatError(
          error instanceof Error
            ? error.message
            : '네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.'
        );
      } finally {
        setIsSending(false);
      }
    },
    [activeUnit, isSending, model, tutorStyle, unitChats]
  );

  // Free study chat sender
  const handleSendFreeMessage = useCallback(
    async (content: string) => {
      const trimmed = content.trim();
      if (!trimmed || isSending) return;

      setChatError(null);
      const userMessage: ChatMessage = {
        id: generateId(),
        role: 'user',
        content: trimmed,
        createdAt: Date.now(),
      };

      const nextMessages = [...freeMessages, userMessage];
      setFreeMessages(nextMessages);
      setIsSending(true);

      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: nextMessages.map(({ role, content: text }) => ({
              role,
              content: text,
            })),
            passage: freePassage,
            mode: freeMode,
            model,
            tutorStyle: 'socratic',
          }),
        });

        const data = (await response.json()) as {
          reply?: string;
          model?: GeminiModel;
          error?: string;
        };

        if (!response.ok || !data.reply) {
          throw new Error(data.error || 'AI 튜터 응답을 가져오지 못했습니다.');
        }

        const assistantMessage: ChatMessage = {
          id: generateId(),
          role: 'assistant',
          content: data.reply,
          createdAt: Date.now(),
          model: data.model ?? model,
        };

        const finalMessages = [...nextMessages, assistantMessage];
        setFreeMessages(finalMessages);

        if (auth.currentUser) {
          void persistProfileNow(auth.currentUser.uid, { freeMessages: finalMessages });
        }
      } catch (error) {
        setChatError(
          error instanceof Error
            ? error.message
            : '네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.'
        );
      } finally {
        setIsSending(false);
      }
    },
    [freeMessages, freeMode, freePassage, isSending, model, persistProfileNow]
  );

  const activeUnitTrack = activeUnit ? getTrackMeta(activeUnit.trackId) : undefined;
  const activeUnitProgress = activeUnit
    ? progressByUnit[activeUnit.id] ?? createDefaultProgress()
    : createDefaultProgress();
  const activeUnitMessages = activeUnit
    ? unitChats[activeUnit.id] ??
      createUnitWelcomeMessages(activeUnit.code, activeUnit.koreanTitle)
    : [];

  const freeUserMsgCount = freeMessages.filter((m) => m.role === 'user').length;

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-slate-50">
      <Header
        completedCount={completedCount}
        totalCount={ALL_UNITS.length}
        user={user}
        authLoading={authLoading}
        isSigningIn={isSigningIn}
        lastSyncedAt={lastSyncedAt}
        activeUnitLabel={
          activeUnit
            ? `${activeUnitTrack?.shortTitle ?? ''} · ${activeUnit.code} ${activeUnit.title}`
            : null
        }
        onSignIn={handleManualSignIn}
        onSignOut={handleSignOut}
        onBackToDashboard={() => {
          setChatError(null);
          setActiveUnitId(null);
        }}
      />

      {/* Auth notice bar when inside a unit or free-study view */}
      {authNotice && (activeUnit || activeTab === 'free-study') && (
        <div
          role="alert"
          className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-900"
        >
          <span>{authNotice.message}</span>
          <div className="flex items-center gap-2">
            {authNotice.standaloneUrl && (
              <a
                href={authNotice.standaloneUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md bg-amber-600 px-2.5 py-1 font-bold text-white hover:bg-amber-700"
              >
                <ExternalLink className="h-3 w-3" />
                Open in Browser to Sign In
              </a>
            )}
            <button
              type="button"
              onClick={() => setAuthNotice(null)}
              className="font-semibold underline"
            >
              닫기
            </button>
          </div>
        </div>
      )}

      {activeUnit ? (
        <UnitLearningView
          unit={activeUnit}
          progress={activeUnitProgress}
          messages={activeUnitMessages}
          tutorStyle={tutorStyle}
          model={model}
          isSending={isSending}
          chatError={chatError}
          onUpdateProgress={(patch) => {
            void handleUpdateUnitProgress(activeUnit.id, patch);
          }}
          onTutorStyleChange={handleTutorStyleChange}
          onModelChange={handleModelChange}
          onSendMessage={handleSendUnitMessage}
          onResetChat={() => {
            setChatError(null);
            const resetMsgs = createUnitWelcomeMessages(
              activeUnit.code,
              activeUnit.koreanTitle
            );
            setUnitChats((prev) => ({
              ...prev,
              [activeUnit.id]: resetMsgs,
            }));
            if (auth.currentUser) {
              void saveUnitChat(auth.currentUser.uid, activeUnit.id, resetMsgs);
            }
          }}
          onDismissError={() => setChatError(null)}
          onSelectUnit={handleSelectUnit}
          onBackToDashboard={() => {
            setChatError(null);
            setActiveUnitId(null);
          }}
        />
      ) : activeTab === 'free-study' ? (
        <div className="flex min-h-0 flex-1 flex-col">
          {/* Compact Top Switcher back to Curriculum Tracks */}
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2 sm:px-6">
            <div className="flex items-center gap-1.5 overflow-x-auto">
              <button
                type="button"
                onClick={() => handleTabChange('textbook')}
                className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                교과서 · YBM 영어 I·II
              </button>
              <button
                type="button"
                onClick={() => handleTabChange('olympus')}
                className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                부교재 · EBS 올림포스 1·2
              </button>
              <button
                type="button"
                onClick={() => handleTabChange('free-study')}
                className="shrink-0 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700"
              >
                내 지문 · 사진 질문실 (OCR)
              </button>
            </div>
          </div>

          {/* Mobile Tab Bar for Free Study */}
          <nav
            aria-label="자유 질문실 패널 전환"
            className="grid shrink-0 grid-cols-2 border-b border-slate-200 bg-white p-1.5 lg:hidden"
          >
            <button
              type="button"
              onClick={() => setFreeMobileTab('passage')}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
                freeMobileTab === 'passage'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              지문 보기
            </button>
            <button
              type="button"
              onClick={() => setFreeMobileTab('tutor')}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
                freeMobileTab === 'tutor'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <MessageSquareText className="h-3.5 w-3.5" />
              AI 튜터
              {freeUserMsgCount > 0 && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                    freeMobileTab === 'tutor'
                      ? 'bg-white/20 text-white'
                      : 'bg-indigo-100 text-indigo-700'
                  }`}
                >
                  {freeUserMsgCount}
                </span>
              )}
            </button>
          </nav>

          <main className="min-h-0 flex-1 lg:grid lg:grid-cols-2 lg:divide-x lg:divide-slate-200">
            <div
              className={`h-full min-h-0 ${
                freeMobileTab === 'passage' ? 'block' : 'hidden lg:block'
              }`}
            >
              <PassagePanel
                passage={freePassage}
                mode={freeMode}
                model={model}
                onPassageChange={(val) => {
                  setFreePassage(val);
                  scheduleProfileSync({ freePassage: val });
                }}
                onModeChange={(nextMode) => {
                  setFreeMode(nextMode);
                  scheduleProfileSync({ freeMode: nextMode });
                }}
                onModelChange={handleModelChange}
              />
            </div>

            <div
              className={`h-full min-h-0 ${
                freeMobileTab === 'tutor' ? 'block' : 'hidden lg:block'
              }`}
            >
              <ChatPanel
                messages={freeMessages}
                mode={freeMode}
                model={model}
                hasPassage={freePassage.trim().length > 0}
                isSending={isSending}
                errorMessage={chatError}
                onSendMessage={handleSendFreeMessage}
                onResetChat={() => {
                  setChatError(null);
                  const resetMsgs = createFreeWelcomeMessages();
                  setFreeMessages(resetMsgs);
                  if (auth.currentUser) {
                    void persistProfileNow(auth.currentUser.uid, {
                      freeMessages: resetMsgs,
                    });
                  }
                }}
                onDismissError={() => setChatError(null)}
              />
            </div>
          </main>
        </div>
      ) : (
        <CurriculumDashboard
          activeTab={activeTab}
          progressByUnit={progressByUnit}
          lastUnitId={lastUnitId}
          user={user}
          isSigningIn={isSigningIn}
          authNotice={authNotice}
          onSignIn={handleManualSignIn}
          onDismissAuthNotice={() => setAuthNotice(null)}
          onTabChange={handleTabChange}
          onSelectUnit={handleSelectUnit}
        />
      )}
    </div>
  );
}
