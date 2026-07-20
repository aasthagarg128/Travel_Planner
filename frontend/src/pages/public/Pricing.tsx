import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const plans = [
  { name: 'Free', price: '$0', features: ['1 active trip', 'Basic AI itinerary', 'Community support'] },
  { name: 'Pro', price: '$12/mo', features: ['Unlimited trips', 'Advanced AI planning', 'Offline downloads', 'Priority support'] },
  { name: 'Enterprise', price: 'Contact us', features: ['Team workspaces', 'SSO', 'Dedicated support', 'Custom integrations'] },
];

export function Pricing() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-center text-3xl font-bold">Pricing</h1>
      <p className="mt-2 text-center text-muted-foreground">Simple plans that grow with your travels.</p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.name}>
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <p className="text-2xl font-bold">{plan.price}</p>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <ul className="flex flex-col gap-2 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" /> {f}
                  </li>
                ))}
              </ul>
              <Button variant={plan.name === 'Pro' ? 'default' : 'outline'}>Choose {plan.name}</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
