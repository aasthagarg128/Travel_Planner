import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const downloadables = [
  { label: 'Entire itinerary (PDF)' },
  { label: 'Offline maps' },
  { label: 'Hotel details' },
  { label: 'Emergency contacts' },
];

export function OfflineDownload() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Offline download</h1>
      <p className="text-sm text-muted-foreground">
        Save your trip for offline access — no signal required.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {downloadables.map((d) => (
          <Card key={d.label}>
            <CardHeader>
              <CardTitle className="text-base">{d.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" /> Download
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
