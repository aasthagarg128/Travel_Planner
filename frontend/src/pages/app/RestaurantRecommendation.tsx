import { useState } from 'react';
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
}

const dietaryOptions = ['vegetarian', 'vegan', 'halal', 'jain'];

export function RestaurantRecommendation() {
  const [cuisine, setCuisine] = useState('');
  const [dietary, setDietary] = useState('');
  const [results, setResults] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(false);

  const search = async () => {
    setLoading(true);
    try {
      const data = await restaurantsService.search({
        cuisine: cuisine || undefined,
        dietary: dietary || undefined,
      });
      setResults(data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Restaurant recommendations</h1>

      <Card>
        <CardContent className="flex flex-wrap items-end gap-4 p-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Cuisine</label>
            <Input placeholder="Indian, French…" value={cuisine} onChange={(e) => setCuisine(e.target.value)} className="w-48" />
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

      <div className="grid gap-4 md:grid-cols-3">
        {results.map((r) => (
          <Card key={r.id}>
            <CardHeader>
              <CardTitle className="text-base">{r.name}</CardTitle>
              <p className="text-sm text-muted-foreground">
                {r.cuisine} · {r.price} · ★ {r.rating} {r.openNow ? '· Open now' : ''}
              </p>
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
