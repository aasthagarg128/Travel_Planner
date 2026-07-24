import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Compass, Pencil, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DestinationImage } from '@/components/DestinationImage';
import { Loader } from '@/components/Loader';
import { useToast } from '@/components/Toast';
import { useCurrency } from '@/hooks/useCurrency';
import { tripsService } from '@/services/tripsService';

interface ItineraryDay {
  day: number;
  activities: string[];
}

interface ItineraryHotel {
  name: string;
  pricePerNight: number;
}

interface AlternateDestination {
  name: string;
  reason: string;
}

interface ItineraryData {
  destination: string;
  days: ItineraryDay[];
  hotels: ItineraryHotel[];
  packingList: string[];
  alternateDestinations?: AlternateDestination[];
  mocked?: boolean;
  provider?: string;
}

export function AiTripResult() {
  const { tripId } = useParams<{ tripId: string }>();
  const location = useLocation();
  const { showToast } = useToast();
  const { format } = useCurrency();
  const queryClient = useQueryClient();

  const freshItinerary = (location.state as { itinerary?: ItineraryData } | null)?.itinerary;

  const { data: trip, isLoading } = useQuery({
    queryKey: ['trip', tripId],
    queryFn: () => tripsService.get(tripId!),
    enabled: Boolean(tripId),
  });

  const [itinerary, setItinerary] = useState<ItineraryData | null>(freshItinerary ?? null);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<ItineraryData | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!itinerary && trip?.aiItinerary) {
      setItinerary(trip.aiItinerary as unknown as ItineraryData);
    }
  }, [trip, itinerary]);

  const startEdit = () => {
    if (!itinerary) return;
    setDraft(JSON.parse(JSON.stringify(itinerary)));
    setEditing(true);
  };

  const cancelEdit = () => {
    setDraft(null);
    setEditing(false);
  };

  const saveEdit = async () => {
    if (!draft || !tripId) return;
    setSaving(true);
    try {
      await tripsService.update(tripId, { aiItinerary: draft as unknown as Record<string, unknown> });
      setItinerary(draft);
      queryClient.invalidateQueries({ queryKey: ['trip', tripId] });
      setEditing(false);
      showToast('Itinerary updated', 'success');
    } catch {
      showToast('Could not save changes', 'error');
    } finally {
      setSaving(false);
    }
  };

  const updateActivity = (dayIdx: number, actIdx: number, value: string) => {
    setDraft((d) => {
      if (!d) return d;
      const days = [...d.days];
      const activities = [...days[dayIdx].activities];
      activities[actIdx] = value;
      days[dayIdx] = { ...days[dayIdx], activities };
      return { ...d, days };
    });
  };

  const addActivity = (dayIdx: number) => {
    setDraft((d) => {
      if (!d) return d;
      const days = [...d.days];
      days[dayIdx] = { ...days[dayIdx], activities: [...days[dayIdx].activities, ''] };
      return { ...d, days };
    });
  };

  const removeActivity = (dayIdx: number, actIdx: number) => {
    setDraft((d) => {
      if (!d) return d;
      const days = [...d.days];
      days[dayIdx] = { ...days[dayIdx], activities: days[dayIdx].activities.filter((_, i) => i !== actIdx) };
      return { ...d, days };
    });
  };

  const addDay = () => {
    setDraft((d) => {
      if (!d) return d;
      const nextDayNum = (d.days[d.days.length - 1]?.day ?? 0) + 1;
      return { ...d, days: [...d.days, { day: nextDayNum, activities: [''] }] };
    });
  };

  const removeDay = (dayIdx: number) => {
    setDraft((d) => (d ? { ...d, days: d.days.filter((_, i) => i !== dayIdx) } : d));
  };

  if (isLoading) return <Loader />;

  const shown = editing ? draft : itinerary;

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Your AI-generated itinerary</h1>
        <div className="flex gap-2">
          {itinerary && !editing && (
            <Button variant="outline" onClick={startEdit}>
              <Pencil className="mr-2 h-4 w-4" /> Edit
            </Button>
          )}
          <Link to={`/trips/${tripId}`}>
            <Button variant="outline">View trip details</Button>
          </Link>
        </div>
      </div>

      {!shown ? (
        <Card>
          <CardContent className="p-6 text-sm text-muted-foreground">
            No itinerary data available for this view — generate a new trip from{' '}
            <Link to="/trips/new" className="text-primary hover:underline">
              Create Trip
            </Link>
            .
          </CardContent>
        </Card>
      ) : (
        <>
          <DestinationImage query={shown.destination} className="h-48 w-full rounded-lg" />

          <Card>
            <CardHeader>
              <CardTitle>{shown.destination}</CardTitle>
              {shown.mocked && (
                <p className="text-xs text-amber-600">
                  Mocked response — configure a free AI provider key (Groq, OpenRouter, NVIDIA,
                  Gemini, or HuggingFace) on the backend for real AI-generated output.
                </p>
              )}
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              {shown.days.map((day, dayIdx) => (
                <div key={dayIdx}>
                  <div className="mb-1 flex items-center justify-between">
                    <h3 className="font-semibold">Day {day.day}</h3>
                    {editing && (
                      <button
                        type="button"
                        onClick={() => removeDay(dayIdx)}
                        className="text-xs text-red-600 hover:underline"
                      >
                        Remove day
                      </button>
                    )}
                  </div>

                  {editing ? (
                    <div className="flex flex-col gap-2">
                      {day.activities.map((activity, actIdx) => (
                        <div key={actIdx} className="flex items-start gap-2">
                          <textarea
                            className="min-h-[60px] flex-1 rounded-md border border-slate-300 bg-transparent p-2 text-sm dark:border-slate-700"
                            value={activity}
                            onChange={(e) => updateActivity(dayIdx, actIdx, e.target.value)}
                          />
                          <button
                            type="button"
                            onClick={() => removeActivity(dayIdx, actIdx)}
                            className="mt-2 text-red-600 hover:text-red-700"
                            aria-label="Remove bullet"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                      <Button variant="outline" size="sm" className="self-start" onClick={() => addActivity(dayIdx)}>
                        <Plus className="mr-1 h-3 w-3" /> Add bullet
                      </Button>
                    </div>
                  ) : (
                    <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
                      {day.activities.map((activity, i) => (
                        <li key={i}>{activity}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {editing && (
                <Button variant="outline" size="sm" className="self-start" onClick={addDay}>
                  <Plus className="mr-1 h-3 w-3" /> Add day
                </Button>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Suggested hotels</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground">
                {shown.hotels.map((hotel, i) => (
                  <li key={i}>
                    {hotel.name} — {format(hotel.pricePerNight)}/night
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Packing list</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-inside list-disc text-sm text-muted-foreground">
                {shown.packingList.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {shown.alternateDestinations && shown.alternateDestinations.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Compass className="h-4 w-4 text-primary" /> You might also consider
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3 sm:grid-cols-3">
                {shown.alternateDestinations.map((alt, i) => (
                  <div key={i} className="rounded-md border border-slate-200 p-3 dark:border-slate-800">
                    <p className="text-sm font-semibold">{alt.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{alt.reason}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {editing && (
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={cancelEdit} disabled={saving}>
                Cancel
              </Button>
              <Button onClick={saveEdit} disabled={saving}>
                {saving ? 'Saving…' : 'Save changes'}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
