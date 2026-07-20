import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { callOpenAiCompatibleChat } from './openai-compatible.helper';
import { AiProvider, ChatCompleteOptions, ChatMessage } from './types';

@Injectable()
export class GroqProvider implements AiProvider {
  readonly id = 'groq';

  constructor(private readonly config: ConfigService) {}

  isConfigured(): boolean {
    return Boolean(this.config.get<string>('ai.providers.groq.apiKey'));
  }

  chatComplete(messages: ChatMessage[], opts?: ChatCompleteOptions): Promise<string> {
    return callOpenAiCompatibleChat(
      {
        baseUrl: 'https://api.groq.com/openai/v1/chat/completions',
        apiKey: this.config.get<string>('ai.providers.groq.apiKey')!,
        model: this.config.get<string>('ai.providers.groq.model')!,
      },
      messages,
      opts,
    );
  }
}
