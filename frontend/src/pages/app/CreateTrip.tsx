import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DatePicker } from '@/components/DatePicker';
import { useToast } from '@/components/Toast';
import { useCurrency } from '@/hooks/useCurrency';
import { aiService } from '@/services/aiService';
import { tripsService } from '@/services/tripsService';

export function CreateTrip() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { format } = useCurrency();
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    destination: '',
    startDate: '',
    endDate: '',
    budget: 1000,
    interests: '',
    accommodation: '',
    transport: '',
    diet: '',
    accessibility: '',
  });

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const trip = await tripsService.create({
        destination: form.destination,
        startDate: form.startDate,
        endDate: form.endDate,
        budget: Number(form.budget),
      });

      const itinerary = await aiService.generateItinerary({
        destination: form.destination,
        startDate: form.startDate,
        endDate: form.endDate,
        budget: Number(form.budget),
        interests: form.interests ? form.interests.split(',').map((s) => s.trim()) : undefined,
        accommodation: form.accommodation || undefined,
        transport: form.transport || undefined,
        diet: form.diet || undefined,
        accessibility: form.accessibility || undefined,
      });

      // Persist immediately so it survives a refresh and can be edited later.
      await tripsService.update(trip.id, { aiItinerary: itinerary });

      navigate(`/trips/${trip.id}/ai-result`, { state: { itinerary } });
    } catch {
      showToast('Could not generate itinerary. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Create a new trip</CardTitle>
          <p className="text-sm text-muted-foreground">
            Tell VoyAI your preferences and get an AI-generated itinerary.
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-1 block text-sm font-medium">Destination</label>
              <Input required placeholder="Tokyo, Japan" value={form.destination} onChange={update('destination')} />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Start date</label>
              <DatePicker
                value={form.startDate}
                onChange={(v) => setForm((f) => ({ ...f, startDate: v }))}
                max={form.endDate || undefined}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">End date</label>
              <DatePicker
                value={form.endDate}
                onChange={(v) => setForm((f) => ({ ...f, endDate: v }))}
                min={form.startDate || undefined}
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Budget (USD)</label>
              <Input required type="number" min={0} value={form.budget} onChange={update('budget')} />
              <p className="mt-1 text-xs text-muted-foreground">≈ {format(Number(form.budget) || 0)}</p>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Travelers interests</label>
              <Input placeholder="food, hiking, museums" value={form.interests} onChange={update('interests')} />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Accommodation</label>
              <Input placeholder="Hotel, hostel, Airbnb" value={form.accommodation} onChange={update('accommodation')} />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Transport</label>
              <Input placeholder="Public transit, rental car" value={form.transport} onChange={update('transport')} />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Diet</label>
              <Input placeholder="Vegetarian, halal, none" value={form.diet} onChange={update('diet')} />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Accessibility needs</label>
              <Input placeholder="Wheelchair access, none" value={form.accessibility} onChange={update('accessibility')} />
            </div>

            <div className="md:col-span-2">
              <Button type="submit" disabled={submitting} className="w-full">
                {submitting ? 'Generating itinerary…' : 'Generate itinerary'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
