import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const tabs = ['Wishlist', 'Collections', 'Favorites', 'Visited'] as const;

export function SavedPlaces() {
  const [active, setActive] = useState<(typeof tabs)[number]>('Wishlist');

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Saved places</h1>

      <div className="flex gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`rounded-full px-4 py-1.5 text-sm ${
              active === tab ? 'bg-primary text-primary-foreground' : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">{active}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Places you save while browsing destinations, hotels, and restaurants will show up here
          under &quot;{active}&quot;.
        </CardContent>
      </Card>
    </div>
  );
}
