import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { callOpenAiCompatibleChat } from './openai-compatible.helper';
import { AiProvider, ChatCompleteOptions, ChatMessage } from './types';

@Injectable()
export class OpenRouterProvider implements AiProvider {
  readonly id = 'openrouter';

  constructor(private readonly config: ConfigService) {}

  isConfigured(): boolean {
    return Boolean(this.config.get<string>('ai.providers.openRouter.apiKey'));
  }

  chatComplete(messages: ChatMessage[], opts?: ChatCompleteOptions): Promise<string> {
    return callOpenAiCompatibleChat(
      {
        baseUrl: 'https://openrouter.ai/api/v1/chat/completions',
        apiKey: this.config.get<string>('ai.providers.openRouter.apiKey')!,
        model: this.config.get<string>('ai.providers.openRouter.model')!,
        extraHeaders: {
          'HTTP-Referer': this.config.get<string>('frontendUrl') ?? 'http://localhost:5173',
          'X-Title': 'VoyAI',
        },
      },
      messages,
      opts,
    );
  }
}
