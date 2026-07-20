import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DatePicker } from '@/components/DatePicker';
import { useCurrency } from '@/hooks/useCurrency';
import { hotelsService } from '@/services/hotelsService';

interface Hotel {
  id: string;
  name: string;
  rating: number;
  pricePerNight: number;
  amenities: string[];
  distanceKm: number;
}

const amenityOptions = ['pool', 'gym', 'spa', 'parking', 'breakfast', 'petFriendly'];

export function HotelRecommendation() {
  const { format } = useCurrency();
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [maxBudget, setMaxBudget] = useState('');
  const [minRating, setMinRating] = useState('');
  const [amenities, setAmenities] = useState<string[]>([]);
  const [results, setResults] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const toggleAmenity = (a: string) =>
    setAmenities((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]));

  const search = async () => {
    setLoading(true);
    try {
      const data = await hotelsService.search({
        destination: destination || undefined,
        checkIn: checkIn || undefined,
        checkOut: checkOut || undefined,
        maxBudget: maxBudget ? Number(maxBudget) : undefined,
        minRating: minRating ? Number(minRating) : undefined,
        amenities: amenities.length ? amenities.join(',') : undefined,
      });
      setResults(data);
      setSearched(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Hotel recommendations</h1>

      <Card>
        <CardContent className="flex flex-col gap-4 p-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="mb-1 block text-sm font-medium">Destination</label>
              <Input placeholder="Kyoto, Japan" value={destination} onChange={(e) => setDestination(e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Check-in</label>
              <DatePicker value={checkIn} onChange={setCheckIn} max={checkOut || undefined} />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Check-out</label>
              <DatePicker value={checkOut} onChange={setCheckOut} min={checkIn || undefined} />
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium">Max budget / night</label>
              <Input type="number" value={maxBudget} onChange={(e) => setMaxBudget(e.target.value)} className="w-40" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Min rating</label>
              <Input type="number" min={1} max={5} value={minRating} onChange={(e) => setMinRating(e.target.value)} className="w-28" />
            </div>
            <div className="flex flex-wrap gap-2">
              {amenityOptions.map((a) => (
                <button
                  key={a}
                  onClick={() => toggleAmenity(a)}
                  className={`rounded-full border px-3 py-1 text-xs ${
                    amenities.includes(a)
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
            <Button onClick={search} disabled={loading}>
              {loading ? 'Searching…' : 'Search'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {searched && results.length === 0 && (
        <p className="text-sm text-muted-foreground">
          No hotels match your filters — try widening your budget/rating range, removing an amenity, or
          searching a different destination.
        </p>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {results.map((hotel) => (
          <Card key={hotel.id}>
            <CardHeader>
              <CardTitle className="text-base">{hotel.name}</CardTitle>
              <p className="text-sm text-muted-foreground">
                ★ {hotel.rating} · {hotel.distanceKm} km away
              </p>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <p className="font-semibold">{format(hotel.pricePerNight)}/night</p>
              <div className="flex flex-wrap gap-1">
                {hotel.amenities.map((a) => (
                  <span key={a} className="rounded-full bg-slate-100 px-2 py-0.5 text-xs dark:bg-slate-800">
                    {a}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
