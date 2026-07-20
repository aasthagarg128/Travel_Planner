import { ChatCompleteOptions, ChatMessage } from './types';

const DEFAULT_TIMEOUT_MS = 20_000;

export interface OpenAiCompatibleConfig {
  baseUrl: string;
  apiKey: string;
  model: string;
  extraHeaders?: Record<string, string>;
}

/**
 * Shared caller for the OpenAI-style `/chat/completions` shape used by
 * OpenRouter, Groq, NVIDIA NIM, and HuggingFace's Inference Providers router.
 */
export async function callOpenAiCompatibleChat(
  config: OpenAiCompatibleConfig,
  messages: ChatMessage[],
  opts?: ChatCompleteOptions,
): Promise<string> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

  try {
    const response = await fetch(config.baseUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.apiKey}`,
        ...config.extraHeaders,
      },
      body: JSON.stringify({
        model: config.model,
        messages,
        max_tokens: opts?.maxTokens ?? 1024,
        temperature: opts?.temperature ?? 0.7,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const body = await response.text().catch(() => '');
      throw new Error(`HTTP ${response.status}: ${body.slice(0, 300)}`);
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;
    if (typeof content !== 'string' || !content.trim()) {
      throw new Error('Empty response content');
    }
    return content;
  } finally {
    clearTimeout(timeout);
  }
}
