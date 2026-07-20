import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { callOpenAiCompatibleChat } from './openai-compatible.helper';
import { AiProvider, ChatCompleteOptions, ChatMessage } from './types';

@Injectable()
export class HuggingFaceProvider implements AiProvider {
  readonly id = 'huggingface';

  constructor(private readonly config: ConfigService) {}

  isConfigured(): boolean {
    return Boolean(this.config.get<string>('ai.providers.huggingFace.apiKey'));
  }

  chatComplete(messages: ChatMessage[], opts?: ChatCompleteOptions): Promise<string> {
    return callOpenAiCompatibleChat(
      {
        baseUrl: 'https://router.huggingface.co/v1/chat/completions',
        apiKey: this.config.get<string>('ai.providers.huggingFace.apiKey')!,
        model: this.config.get<string>('ai.providers.huggingFace.model')!,
      },
      messages,
      opts,
    );
  }
}
