import { useEffect, useState } from 'react';
import { Download, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { tripsService } from '@/services/tripsService';
import type { Trip } from '@/types';

interface TripWithExtras extends Trip {
  hotels?: { name: string; pricePerNight?: number; rating?: number }[];
}

function downloadTextFile(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export function OfflineDownload() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [trip, setTrip] = useState<TripWithExtras | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    tripsService.list().then((data) => {
      setTrips(data);
      if (data[0]) setSelectedId(data[0].id);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!selectedId) {
      setTrip(null);
      return;
    }
    tripsService.get(selectedId).then((data) => setTrip(data as TripWithExtras));
  }, [selectedId]);

  const downloadItinerary = () => {
    if (!trip) return;
    const lines = [
      `${trip.destination} — Trip Itinerary`,
      `${trip.startDate.slice(0, 10)} to ${trip.endDate.slice(0, 10)} · Budget: $${trip.budget}`,
      '',
    ];
    const itinerary = trip.aiItinerary as { days?: { day: number; activities: string[] }[] } | null;
    if (itinerary?.days?.length) {
      for (const day of itinerary.days) {
        lines.push(`Day ${day.day}`);
        for (const activity of day.activities) lines.push(`  - ${activity}`);
        lines.push('');
      }
    } else {
      lines.push('No AI itinerary has been generated for this trip yet.');
    }
    downloadTextFile(`${slugify(trip.destination)}-itinerary.txt`, lines.join('\n'));
  };

  const downloadHotels = () => {
    if (!trip) return;
    const lines = [`${trip.destination} — Hotel Details`, ''];
    if (trip.hotels?.length) {
      for (const hotel of trip.hotels) {
        lines.push(`${hotel.name}${hotel.pricePerNight ? ` — $${hotel.pricePerNight}/night` : ''}${hotel.rating ? ` — ★ ${hotel.rating}` : ''}`);
      }
    } else {
      lines.push('No hotels have been saved for this trip yet — add one from the Hotels page.');
    }
    downloadTextFile(`${slugify(trip.destination)}-hotels.txt`, lines.join('\n'));
  };

  const downloadEmergencyInfo = () => {
    if (!trip) return;
    const lines = [
      `${trip.destination} — Emergency Contacts`,
      '',
      'General emergency numbers (verify locally on arrival):',
      '  - EU/UK: 112',
      '  - USA/Canada: 911',
      '  - Australia: 000',
      '  - India: 112',
      '',
      'Before you go, look up and add:',
      '  - Your embassy or consulate in ' + trip.destination,
      '  - Local police / tourist police number',
      '  - Your travel insurance emergency line',
      '  - Your hotel front desk number',
    ];
    downloadTextFile(`${slugify(trip.destination)}-emergency-contacts.txt`, lines.join('\n'));
  };

  const openOfflineMaps = () => {
    if (!trip) return;
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(trip.destination)}`, '_blank');
  };

  const downloadables = [
    { label: 'Entire itinerary (.txt)', action: downloadItinerary, icon: Download },
    { label: 'Hotel details (.txt)', action: downloadHotels, icon: Download },
    { label: 'Emergency contacts (.txt)', action: downloadEmergencyInfo, icon: Download },
    { label: 'Open maps for offline saving', action: openOfflineMaps, icon: MapPin },
  ];

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Offline download</h1>
      <p className="text-sm text-muted-foreground">
        Save your trip details for offline access — no signal required.
      </p>

      {!loading && trips.length === 0 && (
        <p className="text-sm text-muted-foreground">
          You don&apos;t have any trips yet — create one first from the Dashboard.
        </p>
      )}

      {trips.length > 0 && (
        <div>
          <label className="mb-1 block text-sm font-medium">Trip</label>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="h-10 w-full max-w-sm rounded-md border border-slate-300 bg-transparent px-3 text-sm dark:border-slate-700"
          >
            {trips.map((t) => (
              <option key={t.id} value={t.id}>
                {t.destination} ({t.startDate.slice(0, 10)})
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {downloadables.map((d) => (
          <Card key={d.label}>
            <CardHeader>
              <CardTitle className="text-base">{d.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <Button variant="outline" onClick={d.action} disabled={!trip}>
                <d.icon className="mr-2 h-4 w-4" /> Download
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
