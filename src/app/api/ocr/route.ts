import { NextResponse } from 'next/server';
import { getGeminiClient, MissingApiKeyError } from '@/lib/gemini';
import { OCR_SYSTEM_PROMPT, OCR_USER_PROMPT } from '@/lib/prompts';

export const runtime = 'nodejs';

const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024; // 10MB
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('image') ?? formData.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: '이미지 파일이 전달되지 않았습니다.' },
        { status: 400 }
      );
    }

    const mimeType = file.type === 'image/jpg' ? 'image/jpeg' : file.type;
    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: 'JPG, PNG, WEBP 형식의 이미지 파일만 업로드할 수 있습니다.' },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_IMAGE_SIZE_BYTES) {
      return NextResponse.json(
        { error: '이미지 파일 크기는 10MB 이하만 지원합니다.' },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const base64Data = Buffer.from(arrayBuffer).toString('base64');

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          role: 'user',
          parts: [
            {
              inlineData: {
                mimeType,
                data: base64Data,
              },
            },
            {
              text: OCR_USER_PROMPT,
            },
          ],
        },
      ],
      config: {
        systemInstruction: OCR_SYSTEM_PROMPT,
        temperature: 0.1,
      },
    });

    const rawText = (response.text ?? '').trim();
    const cleanedText = rawText
      .replace(/^```(?:text|markdown)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    if (!cleanedText) {
      return NextResponse.json(
        { error: '이미지에서 영어 지문을 찾지 못했습니다. 글자가 선명한 사진으로 다시 시도해 주세요.' },
        { status: 422 }
      );
    }

    return NextResponse.json({ text: cleanedText });
  } catch (error) {
    if (error instanceof MissingApiKeyError) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    console.error('[/api/ocr] Error:', error);
    return NextResponse.json(
      { error: '이미지에서 텍스트를 추출하는 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' },
      { status: 500 }
    );
  }
}
