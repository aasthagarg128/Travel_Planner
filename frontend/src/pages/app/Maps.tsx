import { GoogleMap, useJsApiLoader } from '@react-google-maps/api';
import { Card, CardContent } from '@/components/ui/card';

const containerStyle = { width: '100%', height: '500px', borderRadius: '0.75rem' };
const defaultCenter = { lat: 48.8566, lng: 2.3522 }; // Paris, as a placeholder center

export function Maps() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: apiKey ?? '',
    id: 'voyai-google-map-script',
  });

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Maps</h1>
      <p className="text-sm text-muted-foreground">
        Nearby places, walking routes, metro, and traffic overlays for your trip.
      </p>

      {!apiKey ? (
        <Card>
          <CardContent className="p-6 text-sm text-muted-foreground">
            Set <code>VITE_GOOGLE_MAPS_API_KEY</code> in the frontend environment to enable the
            interactive map. Showing a placeholder for now.
          </CardContent>
        </Card>
      ) : isLoaded ? (
        <GoogleMap mapContainerStyle={containerStyle} center={defaultCenter} zoom={12} />
      ) : (
        <div className="flex h-[500px] items-center justify-center rounded-lg border border-dashed border-slate-300 text-sm text-muted-foreground dark:border-slate-700">
          Loading map…
        </div>
      )}
    </div>
  );
}
