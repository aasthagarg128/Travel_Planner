import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DestinationImage } from '@/components/DestinationImage';

const destinations = ['Paris', 'Tokyo', 'Bali', 'New York', 'Cape Town'];

export function Landing() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Plan your next trip with <span className="text-primary">AI</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          VoyAI consolidates itinerary planning, bookings, budgeting, and real-time travel
          assistance into one intelligent app.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link to="/register">
            <Button size="lg">Start planning</Button>
          </Link>
          <Link to="/pricing">
            <Button size="lg" variant="outline">
              View pricing
            </Button>
          </Link>
        </div>
      </section>

      <section className="mt-20">
        <h2 className="mb-6 text-center text-2xl font-semibold">Popular destinations</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {destinations.map((d) => (
            <Card key={d} className="overflow-hidden">
              <DestinationImage query={d} className="h-32 w-full" />
            </Card>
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
  );
}
