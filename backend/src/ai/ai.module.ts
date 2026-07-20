import { Module } from '@nestjs/common';
import { AiController } from './ai.controller';
import { AiService } from './ai.service';
import { AiProviderRouter } from './providers/ai-provider-router';
import { GeminiProvider } from './providers/gemini.provider';
import { GroqProvider } from './providers/groq.provider';
import { HuggingFaceProvider } from './providers/huggingface.provider';
import { NvidiaProvider } from './providers/nvidia.provider';
import { OpenRouterProvider } from './providers/openrouter.provider';

@Module({
  controllers: [AiController],
  providers: [
    AiService,
    AiProviderRouter,
    GroqProvider,
    OpenRouterProvider,
    NvidiaProvider,
    GeminiProvider,
    HuggingFaceProvider,
  ],
  exports: [AiService],
})
export class AiModule {}
