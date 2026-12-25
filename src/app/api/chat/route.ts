import { NextResponse } from 'next/server';
import { ALLOWED_MODES, DEFAULT_MODE } from '@/lib/constants';
import { getGeminiClient, MissingApiKeyError, resolveModel } from '@/lib/gemini';
import { buildTutorSystemInstruction } from '@/lib/prompts';
import type { StudyMode } from '@/types/study';
import type { TutorStyle, UnitContextPayload } from '@/types/curriculum';

export const runtime = 'nodejs';

interface IncomingMessage {
  role: 'user' | 'assistant' | 'model';
  content: string;
}

interface ChatRequestBody {
  messages?: IncomingMessage[];
  passage?: string;
  mode?: string;
  model?: string;
  tutorStyle?: string;
  unitContext?: UnitContextPayload | null;
}

function resolveMode(input?: string): StudyMode {
  if (input && (ALLOWED_MODES as readonly string[]).includes(input)) {
    return input as StudyMode;
  }
  return DEFAULT_MODE;
}

function resolveTutorStyle(input?: string): TutorStyle {
  return input === 'concept' ? 'concept' : 'socratic';
}

function buildGeminiContents(messages: IncomingMessage[]) {
  const normalized: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

  for (const msg of messages) {
    const text = typeof msg.content === 'string' ? msg.content.trim() : '';
    if (!text) continue;

    const role: 'user' | 'model' = msg.role === 'user' ? 'user' : 'model';

    // Gemini multi-turn history must begin with a user message.
    if (normalized.length === 0 && role !== 'user') {
      continue;
    }

    const previous = normalized[normalized.length - 1];
    if (previous && previous.role === role) {
      previous.parts[0].text = `${previous.parts[0].text}\n\n${text}`;
    } else {
      normalized.push({ role, parts: [{ text }] });
    }
  }

  return normalized;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ChatRequestBody;
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];
    const passage = typeof body.passage === 'string' ? body.passage : '';
    const mode = resolveMode(body.mode);
    const model = resolveModel(body.model);
    const tutorStyle = resolveTutorStyle(body.tutorStyle);
    const unitContext = body.unitContext ?? null;

    const contents = buildGeminiContents(rawMessages);
    if (contents.length === 0) {
      return NextResponse.json(
        { error: '전송할 질문 내용이 비어 있습니다.' },
        { status: 400 }
      );
    }

    const ai = getGeminiClient();
    const systemInstruction = buildTutorSystemInstruction(
      passage,
      mode,
      tutorStyle,
      unitContext
    );

    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction,
        temperature: 0.4,
      },
    });

    const reply = (response.text ?? '').trim();
    if (!reply) {
      return NextResponse.json(
        { error: 'AI 튜터가 응답을 생성하지 못했습니다. 다시 시도해 주세요.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply, model });
  } catch (error) {
    if (error instanceof MissingApiKeyError) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    console.error('[/api/chat] Error:', error);
    return NextResponse.json(
      { error: 'AI 튜터와 통신하는 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' },
      { status: 500 }
    );
  }
}
