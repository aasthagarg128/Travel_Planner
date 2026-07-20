import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DestinationImage } from '@/components/DestinationImage';
import { Loader } from '@/components/Loader';
import { useCurrency } from '@/hooks/useCurrency';
import { tripsService } from '@/services/tripsService';

export function TripDetails() {
  const { tripId } = useParams<{ tripId: string }>();
  const { format } = useCurrency();
  const { data: trip, isLoading } = useQuery({
    queryKey: ['trip', tripId],
    queryFn: () => tripsService.get(tripId!),
    enabled: Boolean(tripId),
  });

  if (isLoading) return <Loader />;
  if (!trip) return <p className="text-sm text-muted-foreground">Trip not found.</p>;

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <DestinationImage query={trip.destination} className="h-48 w-full rounded-lg" showLabel={false} />

      <div>
        <h1 className="text-2xl font-bold">{trip.destination}</h1>
        <p className="text-sm text-muted-foreground">
          {new Date(trip.startDate).toLocaleDateString()} — {new Date(trip.endDate).toLocaleDateString()} · Budget{' '}
          {format(trip.budget)}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Timeline</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Day-by-day itinerary items will appear here once added.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Hotel details</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Booked hotels for this trip will appear here.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Budget</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            See the full breakdown on the Expense Tracker page.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Tickets</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Flight and activity tickets will appear here.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
