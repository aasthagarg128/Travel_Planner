import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function Contact() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <Card>
        <CardHeader>
          <CardTitle>Contact us</CardTitle>
          <p className="text-sm text-muted-foreground">
            Questions, feedback, or partnership inquiries — send us a message.
          </p>
        </CardHeader>
        <CardContent>
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
            <Input placeholder="Your name" />
            <Input type="email" placeholder="Your email" />
            <textarea
              className="min-h-[120px] rounded-md border border-slate-300 bg-transparent p-3 text-sm dark:border-slate-700"
              placeholder="Your message"
            />
            <Button type="submit">Send message</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
