import { useQuery } from '@tanstack/react-query';
import { PlaneTakeoff } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DestinationImage } from '@/components/DestinationImage';
import { Loader } from '@/components/Loader';
import { useAuth } from '@/hooks/useAuth';
import { tripsService } from '@/services/tripsService';

export function Dashboard() {
  const { user } = useAuth();
  const { data: trips, isLoading } = useQuery({ queryKey: ['trips'], queryFn: tripsService.list });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Welcome back{user ? `, ${user.name}` : ''}</h1>
          <p className="text-sm text-muted-foreground">Here&apos;s what&apos;s coming up.</p>
        </div>
        <Link to="/trips/new">
          <Button>
            <PlaneTakeoff className="mr-2 h-4 w-4" /> New trip
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Upcoming trips</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Loader />
            ) : trips && trips.length > 0 ? (
              <ul className="flex flex-col gap-3">
                {trips.map((trip) => (
                  <li key={trip.id}>
                    <Link
                      to={`/trips/${trip.id}`}
                      className="flex items-center gap-3 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <DestinationImage
                        query={trip.destination}
                        showLabel={false}
                        className="h-12 w-16 shrink-0 rounded-md"
                      />
                      <span className="text-sm hover:text-primary">
                        {trip.destination} — {new Date(trip.startDate).toLocaleDateString()}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">No trips yet. Create your first one!</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Weather</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Forecasts for your destinations will appear here once a trip is selected.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">AI suggestions</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Personalized destination and activity suggestions from VoyAI.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
