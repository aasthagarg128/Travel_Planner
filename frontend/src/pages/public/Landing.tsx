import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DestinationFactCard } from '@/components/DestinationFactCard';

const destinations = ['Paris', 'Tokyo', 'Bali', 'New York', 'Cape Town'];

const HERO_PHOTO =
  'https://images.unsplash.com/photo-1448518340475-e3c680e9b4be?w=1920&q=80&auto=format&fit=crop';

export function Landing() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <img
          src={HERO_PHOTO}
          alt="Scenic travel destination"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/70 to-white dark:to-slate-950" />
        <div className="bg-hero-glow absolute inset-0" />

        <div className="relative mx-auto max-w-6xl px-6 py-28 text-center md:py-36">
          <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
            Plan your next trip with <span className="text-accent">AI</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-200">
            VoyAI consolidates itinerary planning, bookings, budgeting, and real-time travel
            assistance into one intelligent app.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link to="/register">
              <Button size="lg" variant="accent">
                Start planning
              </Button>
            </Link>
            <Link to="/pricing">
              <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10">
                View pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-16">
        <section>
          <h2 className="mb-1 text-center text-2xl font-semibold">Popular destinations</h2>
          <p className="mb-6 text-center text-sm text-muted-foreground">
            Click a destination for a fun fact.
          </p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {destinations.map((d) => (
              <DestinationFactCard key={d} destination={d} className="h-32" />
            ))}
          </div>
        </section>

        <section className="mt-20 grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>AI itinerary generation</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Tell VoyAI your budget, dates, and interests — get a full day-by-day plan in seconds.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Dynamic replanning</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Weather changes or flight delays automatically update your plan.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Travel assistant</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Chat with an AI assistant during your trip for real-time recommendations.
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
