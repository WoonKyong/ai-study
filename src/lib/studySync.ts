'use client';

import {
  collection,
  doc,
  onSnapshot,
  query,
  setDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import {
  ALLOWED_MODELS,
  ALLOWED_MODES,
  DEFAULT_MODE,
  DEFAULT_MODEL,
} from '@/lib/constants';
import type { ChatMessage, GeminiModel, StudyMode } from '@/types/study';
import type {
  MainTab,
  StudyStep,
  TutorStyle,
  UnitProgress,
} from '@/types/curriculum';

export interface CloudStudyProfile {
  ownerId: string;
  activeTab: MainTab;
  lastUnitId?: string;
  model: GeminiModel;
  tutorStyle: TutorStyle;
  freePassage: string;
  freeMode: StudyMode;
  freeMessages: ChatMessage[];
  updatedAt: number;
}

function clampString(value: string, maxLen: number): string {
  return value.length > maxLen ? value.slice(0, maxLen) : value;
}

function sanitizeMessages(messages: ChatMessage[], maxCount: number): ChatMessage[] {
  return messages.slice(-maxCount).map((m) => {
    const clean: ChatMessage = {
      id: clampString(String(m.id || Date.now()), 80),
      role: m.role === 'user' ? 'user' : 'assistant',
      content: clampString(String(m.content || ''), 8000),
      createdAt: typeof m.createdAt === 'number' ? m.createdAt : Date.now(),
    };
    if (m.model && (ALLOWED_MODELS as readonly string[]).includes(m.model)) {
      clean.model = m.model;
    }
    return clean;
  });
}

function sanitizeUnitId(unitId: string): string {
  return clampString(unitId.replace(/[^a-z0-9-]/gi, ''), 40);
}

export function unitDocId(uid: string, unitId: string): string {
  return `${uid}__${sanitizeUnitId(unitId)}`;
}

export async function saveStudyProfile(
  uid: string,
  input: Omit<CloudStudyProfile, 'ownerId' | 'updatedAt'>
): Promise<void> {
  const path = `studyProfiles/${uid}`;
  const payload: Record<string, unknown> = {
    ownerId: uid,
    activeTab:
      input.activeTab === 'olympus' || input.activeTab === 'free-study'
        ? input.activeTab
        : 'textbook',
    model: (ALLOWED_MODELS as readonly string[]).includes(input.model)
      ? input.model
      : DEFAULT_MODEL,
    tutorStyle: input.tutorStyle === 'concept' ? 'concept' : 'socratic',
    freePassage: clampString(input.freePassage || '', 15000),
    freeMode: (ALLOWED_MODES as readonly string[]).includes(input.freeMode)
      ? input.freeMode
      : DEFAULT_MODE,
    freeMessages: sanitizeMessages(input.freeMessages || [], 40),
    updatedAt: Date.now(),
  };

  if (input.lastUnitId && input.lastUnitId.trim().length > 0) {
    payload.lastUnitId = sanitizeUnitId(input.lastUnitId);
  }

  try {
    await setDoc(doc(db, 'studyProfiles', uid), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveUnitProgress(
  uid: string,
  unitId: string,
  progress: UnitProgress
): Promise<void> {
  const cleanUnitId = sanitizeUnitId(unitId);
  const docId = unitDocId(uid, cleanUnitId);
  const path = `unitProgress/${docId}`;

  const stepNum = Math.min(4, Math.max(1, Math.trunc(progress.highestStep || 1))) as StudyStep;
  const bestScore = Math.min(10, Math.max(0, Math.trunc(progress.quizBestScore || 0)));

  const payload: Record<string, unknown> = {
    ownerId: uid,
    unitId: cleanUnitId,
    highestStep: stepNum,
    quizPassed: Boolean(progress.quizPassed),
    quizBestScore: bestScore,
    completed: Boolean(progress.completed),
    updatedAt: Date.now(),
  };

  if (typeof progress.customPassage === 'string' && progress.customPassage.length > 0) {
    payload.customPassage = clampString(progress.customPassage, 15000);
  }

  try {
    await setDoc(doc(db, 'unitProgress', docId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveUnitChat(
  uid: string,
  unitId: string,
  messages: ChatMessage[]
): Promise<void> {
  const cleanUnitId = sanitizeUnitId(unitId);
  const docId = unitDocId(uid, cleanUnitId);
  const path = `unitChats/${docId}`;

  const payload = {
    ownerId: uid,
    unitId: cleanUnitId,
    messages: sanitizeMessages(messages, 30),
    updatedAt: Date.now(),
  };

  try {
    await setDoc(doc(db, 'unitChats', docId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export interface SyncCallbacks {
  onProfile: (profile: CloudStudyProfile) => void;
  onProgressMap: (progressMap: Record<string, UnitProgress>) => void;
  onUnitChatsMap: (chatsMap: Record<string, ChatMessage[]>) => void;
  onSyncedAt: (timestamp: number) => void;
  onSyncError: (message: string) => void;
}

export function subscribeUserStudyData(
  uid: string,
  callbacks: SyncCallbacks
): Unsubscribe {
  const unsubscribers: Unsubscribe[] = [];

  const profileRef = doc(db, 'studyProfiles', uid);
  unsubscribers.push(
    onSnapshot(
      profileRef,
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() as Partial<CloudStudyProfile>;
        callbacks.onProfile({
          ownerId: uid,
          activeTab:
            data.activeTab === 'olympus' || data.activeTab === 'free-study'
              ? data.activeTab
              : 'textbook',
          lastUnitId: typeof data.lastUnitId === 'string' ? data.lastUnitId : undefined,
          model:
            typeof data.model === 'string' &&
            (ALLOWED_MODELS as readonly string[]).includes(data.model)
              ? (data.model as GeminiModel)
              : DEFAULT_MODEL,
          tutorStyle: data.tutorStyle === 'concept' ? 'concept' : 'socratic',
          freePassage: typeof data.freePassage === 'string' ? data.freePassage : '',
          freeMode:
            typeof data.freeMode === 'string' &&
            (ALLOWED_MODES as readonly string[]).includes(data.freeMode)
              ? (data.freeMode as StudyMode)
              : DEFAULT_MODE,
          freeMessages: Array.isArray(data.freeMessages) ? data.freeMessages : [],
          updatedAt: typeof data.updatedAt === 'number' ? data.updatedAt : Date.now(),
        });
        callbacks.onSyncedAt(Date.now());
      },
      (err) => {
        callbacks.onSyncError('클라우드 프로필 동기화 중 권한 또는 네트워크 오류가 발생했어요.');
        handleFirestoreError(err, OperationType.GET, `studyProfiles/${uid}`);
      }
    )
  );

  const progressQuery = query(
    collection(db, 'unitProgress'),
    where('ownerId', '==', uid)
  );
  unsubscribers.push(
    onSnapshot(
      progressQuery,
      (snap) => {
        const nextMap: Record<string, UnitProgress> = {};
        snap.forEach((docSnap) => {
          const d = docSnap.data() as Partial<UnitProgress> & { unitId?: string };
          if (typeof d.unitId !== 'string') return;
          nextMap[d.unitId] = {
            highestStep:
              d.highestStep === 2 || d.highestStep === 3 || d.highestStep === 4
                ? d.highestStep
                : 1,
            quizPassed: Boolean(d.quizPassed),
            quizBestScore: typeof d.quizBestScore === 'number' ? d.quizBestScore : 0,
            completed: Boolean(d.completed),
            customPassage:
              typeof d.customPassage === 'string' ? d.customPassage : undefined,
            updatedAt: typeof d.updatedAt === 'number' ? d.updatedAt : Date.now(),
          };
        });
        callbacks.onProgressMap(nextMap);
        callbacks.onSyncedAt(Date.now());
      },
      (err) => {
        callbacks.onSyncError('단원 진도 동기화 중 오류가 발생했어요.');
        handleFirestoreError(err, OperationType.LIST, 'unitProgress');
      }
    )
  );

  const chatsQuery = query(
    collection(db, 'unitChats'),
    where('ownerId', '==', uid)
  );
  unsubscribers.push(
    onSnapshot(
      chatsQuery,
      (snap) => {
        const nextMap: Record<string, ChatMessage[]> = {};
        snap.forEach((docSnap) => {
          const d = docSnap.data() as { unitId?: string; messages?: ChatMessage[] };
          if (typeof d.unitId === 'string' && Array.isArray(d.messages)) {
            nextMap[d.unitId] = d.messages;
          }
        });
        callbacks.onUnitChatsMap(nextMap);
        callbacks.onSyncedAt(Date.now());
      },
      (err) => {
        callbacks.onSyncError('AI 튜터 대화 동기화 중 오류가 발생했어요.');
        handleFirestoreError(err, OperationType.LIST, 'unitChats');
      }
    )
  );

  return () => {
    for (const unsub of unsubscribers) {
      unsub();
    }
  };
}
