import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { callOpenAiCompatibleChat } from './openai-compatible.helper';
import { AiProvider, ChatCompleteOptions, ChatMessage } from './types';

@Injectable()
export class NvidiaProvider implements AiProvider {
  readonly id = 'nvidia';

  constructor(private readonly config: ConfigService) {}

  isConfigured(): boolean {
    return Boolean(this.config.get<string>('ai.providers.nvidia.apiKey'));
  }

  chatComplete(messages: ChatMessage[], opts?: ChatCompleteOptions): Promise<string> {
    return callOpenAiCompatibleChat(
      {
        baseUrl: 'https://integrate.api.nvidia.com/v1/chat/completions',
        apiKey: this.config.get<string>('ai.providers.nvidia.apiKey')!,
        model: this.config.get<string>('ai.providers.nvidia.model')!,
      },
      messages,
      opts,
    );
  }
}
