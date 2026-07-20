import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GeminiProvider } from './gemini.provider';
import { GroqProvider } from './groq.provider';
import { HuggingFaceProvider } from './huggingface.provider';
import { NvidiaProvider } from './nvidia.provider';
import { OpenRouterProvider } from './openrouter.provider';
import { AiProvider, ChatCompleteOptions, ChatMessage } from './types';

export interface AiCompletion {
  text: string;
  provider: string;
}

/**
 * Tries each configured free-tier provider in order until one succeeds.
 * Returns null if none are configured or every attempt fails — callers
 * fall back to their own mocked response in that case.
 */
@Injectable()
export class AiProviderRouter {
  private readonly logger = new Logger(AiProviderRouter.name);
  private readonly providers: AiProvider[];

  constructor(
    private readonly config: ConfigService,
    groq: GroqProvider,
    openRouter: OpenRouterProvider,
    nvidia: NvidiaProvider,
    gemini: GeminiProvider,
    huggingFace: HuggingFaceProvider,
  ) {
    const all: Record<string, AiProvider> = {
      groq,
      openrouter: openRouter,
      nvidia,
      gemini,
      huggingface: huggingFace,
    };

    const order = (this.config.get<string>('ai.providerOrder') ?? '')
      .split(',')
      .map((id) => id.trim().toLowerCase())
      .filter(Boolean);

    this.providers = order.map((id) => all[id]).filter((p): p is AiProvider => Boolean(p));

    const configured = this.providers.filter((p) => p.isConfigured()).map((p) => p.id);
    if (configured.length === 0) {
      this.logger.warn(
        'No AI provider API keys set (GROQ_API_KEY, OPENROUTER_API_KEY, NVIDIA_API_KEY, GEMINI_API_KEY, HUGGINGFACE_API_KEY) — AiService is running in mocked mode.',
      );
    } else {
      this.logger.log(`AI providers configured, in fallback order: ${configured.join(' -> ')}`);
    }
  }

  async complete(messages: ChatMessage[], opts?: ChatCompleteOptions): Promise<AiCompletion | null> {
    for (const provider of this.providers) {
      if (!provider.isConfigured()) continue;

      try {
        const text = await provider.chatComplete(messages, opts);
        return { text, provider: provider.id };
      } catch (error) {
        this.logger.warn(
          `Provider "${provider.id}" failed, trying next: ${error instanceof Error ? error.message : error}`,
        );
      }
    }

    return null;
  }
}
