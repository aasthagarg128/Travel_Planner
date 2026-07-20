import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function ForgotPassword() {
  const [step, setStep] = useState<'email' | 'otp' | 'reset'>('email');

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Reset your password</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {step === 'email' && (
            <>
              <p className="text-sm text-muted-foreground">
                Enter your email and we&apos;ll send you a one-time code.
              </p>
              <Input type="email" placeholder="you@example.com" />
              <Button onClick={() => setStep('otp')}>Send code</Button>
            </>
          )}
          {step === 'otp' && (
            <>
              <p className="text-sm text-muted-foreground">Enter the 6-digit code we emailed you.</p>
              <Input placeholder="123456" maxLength={6} />
              <Button onClick={() => setStep('reset')}>Verify</Button>
            </>
          )}
          {step === 'reset' && (
            <>
              <p className="text-sm text-muted-foreground">Choose a new password.</p>
              <Input type="password" placeholder="New password" />
              <Input type="password" placeholder="Confirm new password" />
              <Button>Reset password</Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
