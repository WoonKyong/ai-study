import { TEXTBOOK_UNITS } from '@/data/textbookUnits';
import { OLYMPUS_UNITS } from '@/data/olympusUnits';
import type { CurriculumUnit, TrackId } from '@/types/curriculum';

export interface TrackMeta {
  id: TrackId;
  group: 'textbook' | 'olympus';
  title: string;
  shortTitle: string;
  subtitle: string;
  badge: string;
}

export const TRACKS: readonly TrackMeta[] = [
  {
    id: 'textbook-1',
    group: 'textbook',
    title: 'YBM (박준언) 영어 I',
    shortTitle: '영어 I (1학기)',
    subtitle: 'Lesson 1~5 핵심 문법 · 구문 · 내신 서술형',
    badge: '교과서 · 2022 개정',
  },
  {
    id: 'textbook-2',
    group: 'textbook',
    title: 'YBM (박준언) 영어 II',
    shortTitle: '영어 II (2학기)',
    subtitle: 'Lesson 1~5 심화 문법 · 구문 · 내신 서술형',
    badge: '교과서 · 2022 개정',
  },
  {
    id: 'olympus-1',
    group: 'olympus',
    title: 'EBS 올림포스 영어독해 기본 1',
    shortTitle: '올림포스 기본 1',
    subtitle: 'Unit 01~08 목적 · 함축 · 주제 · 어법 · 어휘 기본기',
    badge: '부교재 · 2022 개정',
  },
  {
    id: 'olympus-2',
    group: 'olympus',
    title: 'EBS 올림포스 영어독해 기본 2',
    shortTitle: '올림포스 기본 2',
    subtitle: 'Unit 09~16 빈칸 · 순서 · 삽입 · 요약 · 서술형 변별력',
    badge: '부교재 · 2022 개정',
  },
] as const;

export const ALL_UNITS: CurriculumUnit[] = [...TEXTBOOK_UNITS, ...OLYMPUS_UNITS];

export function getUnitsByTrack(trackId: TrackId): CurriculumUnit[] {
  return ALL_UNITS.filter((unit) => unit.trackId === trackId);
}

export function getUnitById(unitId: string): CurriculumUnit | undefined {
  return ALL_UNITS.find((unit) => unit.id === unitId);
}

export function getTrackMeta(trackId: TrackId): TrackMeta | undefined {
  return TRACKS.find((track) => track.id === trackId);
}

export function getNextUnitInTrack(currentUnit: CurriculumUnit): CurriculumUnit | undefined {
  const siblings = getUnitsByTrack(currentUnit.trackId);
  const idx = siblings.findIndex((u) => u.id === currentUnit.id);
  if (idx >= 0 && idx + 1 < siblings.length) {
    return siblings[idx + 1];
  }
  return undefined;
}
