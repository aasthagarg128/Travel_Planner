import { Star } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/Toast';

export function Feedback() {
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState('');
  const { showToast } = useToast();

  const submit = () => {
    showToast('Thanks for your feedback!', 'success');
    setRating(0);
    setMessage('');
  };

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <h1 className="text-2xl font-bold">Feedback</h1>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Rate your experience</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button key={star} onClick={() => setRating(star)} aria-label={`Rate ${star} stars`}>
                <Star
                  className={`h-6 w-6 ${star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
                />
              </button>
            ))}
          </div>
          <textarea
            className="min-h-[120px] rounded-md border border-slate-300 bg-transparent p-3 text-sm dark:border-slate-700"
            placeholder="Bug report or feature request…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <Button onClick={submit} className="self-start">
            Submit feedback
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
