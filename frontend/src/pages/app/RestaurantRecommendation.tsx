import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { restaurantsService } from '@/services/restaurantsService';

interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  price: string;
  rating: number;
  openNow: boolean;
  dietary: string[];
  distanceKm?: number;
}

const dietaryOptions = ['vegetarian', 'vegan', 'halal', 'jain'];
const radiusOptions = [
  { label: '1 km', meters: 1000 },
  { label: '2 km', meters: 2000 },
  { label: '5 km', meters: 5000 },
  { label: '10 km', meters: 10000 },
  { label: '20 km', meters: 20000 },
];

type LocationStatus = 'locating' | 'found' | 'denied' | 'unsupported' | 'error';

export function RestaurantRecommendation() {
  const [cuisine, setCuisine] = useState('');
  const [dietary, setDietary] = useState('');
  const [radiusMeters, setRadiusMeters] = useState(5000);
  const [results, setResults] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locationStatus, setLocationStatus] = useState<LocationStatus>('locating');

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus('unsupported');
      return;
    }
    setLocationStatus('locating');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({ lat: position.coords.latitude, lng: position.coords.longitude });
        setLocationStatus('found');
      },
      (error) => {
        setLocationStatus(error.code === error.PERMISSION_DENIED ? 'denied' : 'error');
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  useEffect(() => {
    requestLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const search = async () => {
    setLoading(true);
    setSearched(true);
    try {
      const data = await restaurantsService.search({
        cuisine: cuisine || undefined,
        dietary: dietary || undefined,
        lat: coords?.lat,
        lng: coords?.lng,
        radiusMeters,
      });
      setResults(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (locationStatus === 'found' || locationStatus === 'denied' || locationStatus === 'error' || locationStatus === 'unsupported') {
      search();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locationStatus]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Restaurant recommendations</h1>
        {locationStatus === 'locating' && (
          <p className="mt-1 text-sm text-muted-foreground">Finding your location…</p>
        )}
        {locationStatus === 'found' && (
          <p className="mt-1 text-sm text-muted-foreground">
            Showing restaurants near your current location.
          </p>
        )}
        {(locationStatus === 'denied' || locationStatus === 'error' || locationStatus === 'unsupported') && (
          <p className="mt-1 flex items-center gap-2 text-sm text-amber-600 dark:text-amber-500">
            {locationStatus === 'denied'
              ? "Location access denied — showing general results, not sorted by distance."
              : locationStatus === 'unsupported'
                ? 'Location is not supported in this browser — showing general results.'
                : "Couldn't get your location — showing general results."}
            <button onClick={requestLocation} className="font-medium underline underline-offset-2">
              Retry
            </button>
          </p>
        )}
      </div>

      <Card>
        <CardContent className="flex flex-wrap items-end gap-4 p-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Cuisine</label>
            <Input placeholder="Indian, French…" value={cuisine} onChange={(e) => setCuisine(e.target.value)} className="w-48" />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Within</label>
            <select
              value={radiusMeters}
              onChange={(e) => setRadiusMeters(Number(e.target.value))}
              disabled={!coords}
              className="h-10 rounded-md border border-slate-300 bg-transparent px-3 text-sm disabled:opacity-50 dark:border-slate-700"
            >
              {radiusOptions.map((r) => (
                <option key={r.meters} value={r.meters}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            {dietaryOptions.map((d) => (
              <button
                key={d}
                onClick={() => setDietary(dietary === d ? '' : d)}
                className={`rounded-full border px-3 py-1 text-xs ${
                  dietary === d ? 'border-primary bg-primary/10 text-primary' : 'border-slate-300 dark:border-slate-700'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          <Button onClick={search} disabled={loading}>
            {loading ? 'Searching…' : 'Search'}
          </Button>
        </CardContent>
      </Card>

      {searched && !loading && results.length === 0 && (
        <p className="text-sm text-muted-foreground">
          No restaurants match your filters — try widening the radius or clearing a filter.
        </p>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {results.map((r) => (
          <Card key={r.id}>
            <CardHeader>
              <CardTitle className="text-base">{r.name}</CardTitle>
              <p className="text-sm text-muted-foreground">
                {r.cuisine} · {r.price} · ★ {r.rating} {r.openNow ? '· Open now' : ''}
              </p>
              {r.distanceKm !== undefined && (
                <p className="text-xs text-muted-foreground">{r.distanceKm} km away</p>
              )}
            </CardHeader>
            <CardContent className="flex flex-wrap gap-1">
              {r.dietary.map((d) => (
                <span key={d} className="rounded-full bg-slate-100 px-2 py-0.5 text-xs dark:bg-slate-800">
                  {d}
                </span>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
