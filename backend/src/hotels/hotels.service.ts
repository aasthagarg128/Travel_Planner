import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { CreateHotelDto } from './dto/create-hotel.dto';
import { SearchHotelsDto } from './dto/search-hotels.dto';

const MOCK_HOTELS = [
  { id: 'mock-hotel-1', name: 'Grand Palace Hotel', rating: 4.6, pricePerNight: 120, amenities: ['pool', 'gym', 'breakfast'], distanceKm: 0.8 },
  { id: 'mock-hotel-2', name: 'Riverside Inn', rating: 4.2, pricePerNight: 75, amenities: ['parking', 'breakfast', 'petFriendly'], distanceKm: 1.5 },
  { id: 'mock-hotel-3', name: 'Skyline Suites', rating: 4.8, pricePerNight: 210, amenities: ['pool', 'spa', 'gym'], distanceKm: 0.3 },
  { id: 'mock-hotel-4', name: 'Budget Traveler Lodge', rating: 3.9, pricePerNight: 45, amenities: ['parking', 'petFriendly'], distanceKm: 2.4 },
  { id: 'mock-hotel-5', name: 'Harborview Suites', rating: 4.4, pricePerNight: 95, amenities: ['breakfast', 'gym'], distanceKm: 1.1 },
  { id: 'mock-hotel-6', name: 'The Metropolitan', rating: 4.9, pricePerNight: 260, amenities: ['pool', 'spa', 'gym', 'breakfast'], distanceKm: 0.2 },
  { id: 'mock-hotel-7', name: 'Cozy Corner B&B', rating: 4.1, pricePerNight: 60, amenities: ['breakfast', 'petFriendly'], distanceKm: 1.8 },
  { id: 'mock-hotel-8', name: 'Downtown Business Hotel', rating: 4.3, pricePerNight: 130, amenities: ['gym', 'parking'], distanceKm: 0.6 },
  { id: 'mock-hotel-9', name: 'Sunset Resort & Spa', rating: 4.7, pricePerNight: 190, amenities: ['pool', 'spa'], distanceKm: 3.2 },
  { id: 'mock-hotel-10', name: 'Backpackers Hub', rating: 3.7, pricePerNight: 30, amenities: ['parking'], distanceKm: 2.9 },
];

interface HotellookHit {
  hotelName?: string;
  location?: { name?: string };
  stars?: number;
  priceAvg?: number;
  priceFrom?: number;
  distance?: number;
}

@Injectable()
export class HotelsService {
  private readonly logger = new Logger(HotelsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {}

  private get token() {
    return this.config.get<string>('integrations.travelpayoutsApiToken');
  }

  async search(query: SearchHotelsDto) {
    if (this.token && query.destination && query.checkIn && query.checkOut) {
      const real = await this.searchReal(query);
      if (real) return this.applyFilters(real, query);
    }
    return this.applyFilters(this.mockResults(), query, { looseAmenityMatch: true });
  }

  private async searchReal(query: SearchHotelsDto) {
    const params = new URLSearchParams({
      location: query.destination!,
      checkIn: query.checkIn!,
      checkOut: query.checkOut!,
      currency: 'usd',
      token: this.token!,
    });

    try {
      const response = await fetch(`https://engine.hotellook.com/api/v2/cache.json?${params}`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const hits: HotellookHit[] = await response.json();
      if (!Array.isArray(hits) || hits.length === 0) return null;

      return hits.map((h, i) => ({
        id: `hotellook-${i}`,
        name: h.hotelName ?? h.location?.name ?? 'Unnamed hotel',
        rating: h.stars ?? 0,
        pricePerNight: Math.round(h.priceAvg ?? h.priceFrom ?? 0),
        amenities: [] as string[],
        distanceKm: h.distance ?? 0,
      }));
    } catch (error) {
      this.logger.warn(
        `Hotellook search failed, falling back to mock data: ${error instanceof Error ? error.message : error}`,
      );
      return null;
    }
  }

  private mockResults() {
    return MOCK_HOTELS;
  }

  private applyFilters(
    hotels: ReturnType<HotelsService['mockResults']>,
    query: SearchHotelsDto,
    opts: { looseAmenityMatch?: boolean } = {},
  ) {
    const amenities = query.amenities?.split(',').map((a) => a.trim()) ?? [];
    return hotels.filter((hotel) => {
      if (query.maxBudget && hotel.pricePerNight > query.maxBudget) return false;
      if (query.minRating && hotel.rating < query.minRating) return false;
      if (amenities.length) {
        const matches = opts.looseAmenityMatch
          ? amenities.some((a) => hotel.amenities.includes(a))
          : amenities.every((a) => hotel.amenities.includes(a));
        if (!matches) return false;
      }
      return true;
    });
  }

  findAllForTrip(tripId: string) {
    return this.prisma.hotel.findMany({ where: { tripId } });
  }

  create(tripId: string, dto: CreateHotelDto) {
    return this.prisma.hotel.create({ data: { ...dto, tripId } });
  }

  async remove(id: string) {
    const hotel = await this.prisma.hotel.findUnique({ where: { id } });
    if (!hotel) throw new NotFoundException('Hotel not found');
    await this.prisma.hotel.delete({ where: { id } });
    return { id };
  }
}
