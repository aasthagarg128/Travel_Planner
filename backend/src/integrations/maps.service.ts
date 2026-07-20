import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MapsService {
  constructor(private readonly config: ConfigService) {}

  private get apiKey() {
    return this.config.get<string>('integrations.googleMapsApiKey');
  }

  async nearbyPlaces(_lat: number, _lng: number, type: string) {
    if (!this.apiKey) {
      return [
        { name: `Mock ${type} #1`, distanceKm: 0.4, rating: 4.5 },
        { name: `Mock ${type} #2`, distanceKm: 1.1, rating: 4.1 },
      ];
    }
    // TODO: call Google Maps Places API with this.apiKey.
    return [];
  }

  async walkingRoute(_originLat: number, _originLng: number, _destLat: number, _destLng: number) {
    if (!this.apiKey) {
      return { distanceKm: 1.2, durationMinutes: 15, steps: ['Head north', 'Turn right', 'Arrive at destination'] };
    }
    // TODO: call Google Maps Directions API with this.apiKey.
    return null;
  }
}
