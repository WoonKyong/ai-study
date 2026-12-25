import { GoogleGenAI } from '@google/genai';
import { ALLOWED_MODELS, DEFAULT_MODEL } from '@/lib/constants';
import type { GeminiModel } from '@/types/study';

export class MissingApiKeyError extends Error {
  constructor() {
    super(
      'GEMINI_API_KEY가 설정되지 않았습니다. .env.local 파일에 유효한 Gemini API 키를 입력해 주세요.'
    );
    this.name = 'MissingApiKeyError';
  }
}

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    throw new MissingApiKeyError();
  }

  return new GoogleGenAI({ apiKey });
}

export function resolveModel(input?: string): GeminiModel {
  if (input && (ALLOWED_MODELS as readonly string[]).includes(input)) {
    return input as GeminiModel;
  }
  return DEFAULT_MODEL;
}
