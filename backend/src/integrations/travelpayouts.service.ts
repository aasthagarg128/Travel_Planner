import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

interface TravelpayoutsFlight {
  origin: string;
  destination: string;
  value: number;
  gate?: string;
  number_of_changes?: number;
  duration?: number;
  depart_date?: string;
  return_date?: string;
}

@Injectable()
export class TravelpayoutsService {
  private readonly logger = new Logger(TravelpayoutsService.name);

  constructor(private readonly config: ConfigService) {}

  private get configured() {
    return Boolean(this.config.get<string>('integrations.travelpayoutsApiToken'));
  }

  async searchFlights(origin: string, destination: string, date: string) {
    if (!this.configured) {
      return [
        { origin, destination, price: 320, currency: 'USD', durationHours: 6.5, transfers: 0, bookingSite: 'Mock Travel' },
        { origin, destination, price: 410, currency: 'USD', durationHours: 5.2, transfers: 1, bookingSite: 'Mock Travel' },
      ];
    }

    const token = this.config.get<string>('integrations.travelpayoutsApiToken');
    const params = new URLSearchParams({
      origin,
      destination,
      currency: 'usd',
      token: token!,
      ...(date && { depart_date: date }),
    });

    try {
      const response = await fetch(`https://api.travelpayouts.com/v2/prices/latest?${params}`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = await response.json();
      const flights: TravelpayoutsFlight[] = data?.data ?? [];

      return flights.map((f) => ({
        origin: f.origin,
        destination: f.destination,
        price: f.value,
        currency: 'USD',
        durationHours: f.duration ? Math.round((f.duration / 60) * 10) / 10 : undefined,
        transfers: f.number_of_changes,
        departDate: f.depart_date,
        returnDate: f.return_date,
        bookingSite: f.gate,
      }));
    } catch (error) {
      this.logger.warn(
        `Travelpayouts flight search failed, falling back to empty result: ${error instanceof Error ? error.message : error}`,
      );
      return [];
    }
  }

  async visaRequirements(destinationCountry: string) {
    return {
      destinationCountry,
      visaRequired: true,
      notes: 'Mocked visa info — wire up a real visa data source before launch.',
    };
  }
}
