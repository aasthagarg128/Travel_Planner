import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SearchRestaurantsDto } from './dto/search-restaurants.dto';

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  price: string;
  rating: number;
  openNow: boolean;
  dietary: string[];
  distanceKm?: number;
}

// Small deterministic lat/lng offsets (roughly 200m-3km) so mock results still
// respond meaningfully to a location + radius search when no real API key is set.
const MOCK_RESTAURANTS: (Omit<Restaurant, 'distanceKm'> & { latOffset: number; lngOffset: number })[] = [
  { id: 'mock-rest-1', name: 'Le Petit Bistro', cuisine: 'French', price: '$$$', rating: 4.5, openNow: true, dietary: ['vegetarian'], latOffset: 0.0018, lngOffset: -0.0012 },
  { id: 'mock-rest-2', name: 'Green Leaf Kitchen', cuisine: 'Indian', price: '$$', rating: 4.3, openNow: true, dietary: ['vegetarian', 'vegan', 'jain'], latOffset: -0.006, lngOffset: 0.004 },
  { id: 'mock-rest-3', name: 'Al Madina Grill', cuisine: 'Middle Eastern', price: '$$', rating: 4.7, openNow: false, dietary: ['halal'], latOffset: 0.012, lngOffset: 0.009 },
  { id: 'mock-rest-4', name: 'Sakura Ramen House', cuisine: 'Japanese', price: '$$', rating: 4.6, openNow: true, dietary: [], latOffset: -0.002, lngOffset: -0.008 },
  { id: 'mock-rest-5', name: 'Nonna\'s Table', cuisine: 'Italian', price: '$$$', rating: 4.4, openNow: true, dietary: ['vegetarian'], latOffset: 0.021, lngOffset: -0.015 },
  { id: 'mock-rest-6', name: 'Corner Diner', cuisine: 'American', price: '$', rating: 4.0, openNow: true, dietary: ['vegan'], latOffset: -0.014, lngOffset: 0.018 },
  { id: 'mock-rest-7', name: 'Spice Route', cuisine: 'Thai', price: '$$', rating: 4.2, openNow: false, dietary: ['vegetarian', 'vegan'], latOffset: 0.03, lngOffset: 0.02 },
  { id: 'mock-rest-8', name: 'Taco Libre', cuisine: 'Mexican', price: '$', rating: 4.3, openNow: true, dietary: [], latOffset: -0.025, lngOffset: -0.022 },
];

const DEFAULT_MOCK_ORIGIN = { lat: 40.7128, lng: -74.006 }; // used when no location is provided at all
const DEFAULT_RADIUS_METERS = 5000;
const EARTH_RADIUS_KM = 6371;

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return EARTH_RADIUS_KM * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const PRICE_LEVEL_SYMBOLS: Record<string, string> = {
  PRICE_LEVEL_FREE: '$',
  PRICE_LEVEL_INEXPENSIVE: '$',
  PRICE_LEVEL_MODERATE: '$$',
  PRICE_LEVEL_EXPENSIVE: '$$$',
  PRICE_LEVEL_VERY_EXPENSIVE: '$$$$',
};

function priceLevelToSymbol(level?: string): string {
  return (level && PRICE_LEVEL_SYMBOLS[level]) ?? '$$';
}

// Places API (New) — the legacy Places API's nearbysearch endpoint is being
// phased out and returns REQUEST_DENIED for newly created keys/projects.
interface GooglePlaceNew {
  id: string;
  displayName?: { text?: string };
  rating?: number;
  priceLevel?: string;
  currentOpeningHours?: { openNow?: boolean };
  location?: { latitude: number; longitude: number };
  primaryTypeDisplayName?: { text?: string };
}

@Injectable()
export class RestaurantsService {
  private readonly logger = new Logger(RestaurantsService.name);

  constructor(private readonly config: ConfigService) {}

  private get apiKey() {
    return this.config.get<string>('integrations.googleMapsApiKey');
  }

  async search(query: SearchRestaurantsDto): Promise<Restaurant[]> {
    const hasLocation = query.lat !== undefined && query.lng !== undefined;

    if (this.apiKey && hasLocation) {
      const real = await this.searchReal(query);
      if (real) return real;
    }

    return this.searchMock(query);
  }

  private async searchReal(query: SearchRestaurantsDto): Promise<Restaurant[] | null> {
    const radius = query.radiusMeters ?? DEFAULT_RADIUS_METERS;

    try {
      const response = await fetch('https://places.googleapis.com/v1/places:searchNearby', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': this.apiKey!,
          'X-Goog-FieldMask':
            'places.id,places.displayName,places.rating,places.priceLevel,places.currentOpeningHours.openNow,places.location,places.primaryTypeDisplayName',
        },
        body: JSON.stringify({
          includedTypes: ['restaurant'],
          maxResultCount: 20,
          locationRestriction: {
            circle: { center: { latitude: query.lat, longitude: query.lng }, radius },
          },
        }),
      });
      if (!response.ok) {
        const body = await response.text().catch(() => '');
        throw new Error(`HTTP ${response.status}: ${body.slice(0, 300)}`);
      }
      const data = await response.json();
      const results: GooglePlaceNew[] = data.places ?? [];
      return results
        .map((place) => ({
          id: place.id,
          name: place.displayName?.text ?? 'Unnamed restaurant',
          cuisine: query.cuisine ?? place.primaryTypeDisplayName?.text ?? 'Restaurant',
          price: priceLevelToSymbol(place.priceLevel),
          rating: place.rating ?? 0,
          openNow: place.currentOpeningHours?.openNow ?? false,
          dietary: [] as string[],
          distanceKm: place.location
            ? Math.round(haversineKm(query.lat!, query.lng!, place.location.latitude, place.location.longitude) * 10) / 10
            : undefined,
        }))
        .filter((r) => !query.openNow || r.openNow)
        .filter((r) => !query.price || r.price === query.price)
        .sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0));
    } catch (error) {
      this.logger.warn(
        `Places nearby search failed, falling back to mock data: ${error instanceof Error ? error.message : error}`,
      );
      return null;
    }
  }

  private searchMock(query: SearchRestaurantsDto): Restaurant[] {
    const origin =
      query.lat !== undefined && query.lng !== undefined ? { lat: query.lat, lng: query.lng } : DEFAULT_MOCK_ORIGIN;
    const radiusKm = (query.radiusMeters ?? DEFAULT_RADIUS_METERS) / 1000;

    return MOCK_RESTAURANTS.map((r) => {
      const lat = origin.lat + r.latOffset;
      const lng = origin.lng + r.lngOffset;
      const { latOffset: _lo, lngOffset: _go, ...rest } = r;
      return { ...rest, distanceKm: Math.round(haversineKm(origin.lat, origin.lng, lat, lng) * 10) / 10 };
    })
      .filter((r) => r.distanceKm === undefined || r.distanceKm <= radiusKm)
      .filter((r) => !query.cuisine || r.cuisine.toLowerCase() === query.cuisine.toLowerCase())
      .filter((r) => !query.price || r.price === query.price)
      .filter((r) => query.openNow === undefined || r.openNow === query.openNow)
      .filter((r) => !query.dietary || r.dietary.includes(query.dietary))
      .sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0));
  }
}
