import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AiProvider, ChatCompleteOptions, ChatMessage } from './types';

const DEFAULT_TIMEOUT_MS = 20_000;

@Injectable()
export class GeminiProvider implements AiProvider {
  readonly id = 'gemini';

  constructor(private readonly config: ConfigService) {}

  isConfigured(): boolean {
    return Boolean(this.config.get<string>('ai.providers.gemini.apiKey'));
  }

  async chatComplete(messages: ChatMessage[], opts?: ChatCompleteOptions): Promise<string> {
    const apiKey = this.config.get<string>('ai.providers.gemini.apiKey')!;
    const model = this.config.get<string>('ai.providers.gemini.model')!;

    const systemMessages = messages.filter((m) => m.role === 'system');
    const turns = messages.filter((m) => m.role !== 'system');

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: turns.map((m) => ({
              role: m.role === 'assistant' ? 'model' : 'user',
              parts: [{ text: m.content }],
            })),
            ...(systemMessages.length && {
              systemInstruction: {
                parts: [{ text: systemMessages.map((m) => m.content).join('\n') }],
              },
            }),
            generationConfig: {
              maxOutputTokens: opts?.maxTokens ?? 1024,
              temperature: opts?.temperature ?? 0.7,
            },
          }),
          signal: controller.signal,
        },
      );

      if (!response.ok) {
        const body = await response.text().catch(() => '');
        throw new Error(`HTTP ${response.status}: ${body.slice(0, 300)}`);
      }

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (typeof text !== 'string' || !text.trim()) {
        throw new Error('Empty response content');
      }
      return text;
    } finally {
      clearTimeout(timeout);
    }
  }
}
