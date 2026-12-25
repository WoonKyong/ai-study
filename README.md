# 소크라테스 영어 — 고2 영어 독학 AI 튜터 (MVP)

대한민국 고등학교 2학년 학생의 영어 독학을 돕는 소크라테스식 AI 튜터 웹 애플리케이션(PWA)입니다.

## 주요 기능
- **반응형 학습 레이아웃**: 데스크톱 좌우 50:50 분할 / 모바일 `[지문 보기]` · `[AI 튜터]` 탭 전환
- **영어 지문 & OCR**: 지문 직접 입력, 고2 모의고사 샘플 지문 불러오기, 문제집 사진 업로드(`/api/ocr`, `gemini-2.5-flash`)
- **3가지 학습 모드**: `문제 풀이`, `구문 분석`, `내신 변형 문제`
- **모델 전환**: 빠른 대화(`gemini-2.5-flash`) ↔ 고난도 문항(`gemini-2.5-pro`)
- **소크라테스식 AI 튜터 (`/api/chat`)**: 정답 스포일러 금지, 3~4문장 짧은 호흡, 3단계 힌트 프로세스 및 최종 진단 배지(`[진단: 어휘 부족]`, `[진단: 구문 해석 오류]`, `[진단: 논리적 비약]`)
- **자동 저장**: `localStorage`에 지문, 학습 모드, 모델, 대화 내역 자동 보존
- **PWA 설치 지원**: PC(Chrome/Edge) 및 모바일(Android/iOS) 홈 화면 설치 지원

## 로컬 실행 방법

1. 환경 변수 설정
```bash
cp .env.example .env.local
# .env.local 파일의 GEMINI_API_KEY 에 Google AI Studio API 키를 입력하세요.
```

2. 패키지 설치 및 개발 서버 실행
```bash
npm install
npm run dev
```

3. 프로덕션 빌드 테스트
```bash
npm run build
npm run start
```

## Google Cloud Run 배포

`next.config.ts`에 `output: 'standalone'`이 적용되어 있으며, 포트 `8080`을 노출하는 멀티 스테이지 `Dockerfile`이 포함되어 있습니다.

```bash
gcloud run deploy socratic-english-tutor \
  --source . \
  --region asia-northeast3 \
  --set-env-vars GEMINI_API_KEY=your_gemini_api_key_here
```

> 배포 후 HTTPS URL로 접속하면 PC 브라우저 주소창 또는 상단 **앱 설치** 버튼, 모바일(Android Chrome / iOS Safari 홈 화면에 추가)에서 PWA로 바로 설치할 수 있습니다.
