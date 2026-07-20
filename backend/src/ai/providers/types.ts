export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface ChatCompleteOptions {
  maxTokens?: number;
  temperature?: number;
}

export interface AiProvider {
  readonly id: string;
  isConfigured(): boolean;
  chatComplete(messages: ChatMessage[], opts?: ChatCompleteOptions): Promise<string>;
}
