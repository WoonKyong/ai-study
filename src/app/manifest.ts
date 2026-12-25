import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: '아인이의 광교고 영어 — YBM 교과서 · EBS 올림포스',
    short_name: '아인이 영어',
    description:
      '광교고 2학년 YBM 영어 I·II 교과서와 EBS 올림포스 기본 1·2를 기본 개념부터 4단계로 완성하는 아인이 전용 AI 튜터 앱',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'any',
    background_color: '#f8fafc',
    theme_color: '#4f46e5',
    lang: 'ko',
    categories: ['education', 'productivity'],
    icons: [
      {
        src: '/icons/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-maskable-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
