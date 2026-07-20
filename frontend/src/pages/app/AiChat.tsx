import { Send } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { aiService } from '@/services/aiService';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const suggestedQuestions = [
  'Find cheap food nearby',
  'Translate this menu',
  'Where can I buy SIM cards?',
  'Is this area safe?',
  'Best place to watch sunset?',
];

export function AiChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: "Hi! I'm your VoyAI travel assistant. Ask me anything about your trip." },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);

  const send = async (message: string) => {
    if (!message.trim()) return;
    setMessages((m) => [...m, { role: 'user', content: message }]);
    setInput('');
    setSending(true);
    try {
      const { reply } = await aiService.chat(message);
      setMessages((m) => [...m, { role: 'assistant', content: reply }]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-8rem)] max-w-2xl flex-col gap-4">
      <Card className="flex-1 overflow-y-auto">
        <CardContent className="flex flex-col gap-3 p-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`max-w-[80%] rounded-lg px-4 py-2 text-sm ${
                msg.role === 'user'
                  ? 'ml-auto bg-primary text-primary-foreground'
                  : 'bg-slate-100 dark:bg-slate-800'
              }`}
            >
              {msg.content}
            </div>
          ))}
          {sending && <div className="text-xs text-muted-foreground">VoyAI is typing…</div>}
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-2">
        {suggestedQuestions.map((q) => (
          <button
            key={q}
            onClick={() => send(q)}
            className="rounded-full border border-slate-300 px-3 py-1 text-xs hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            {q}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex gap-2"
      >
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask VoyAI anything…"
        />
        <Button type="submit" disabled={sending}>
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}
