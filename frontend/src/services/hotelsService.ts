import { api } from '@/lib/axios';

export interface HotelSearchParams {
  destination?: string;
  checkIn?: string;
  checkOut?: string;
  maxBudget?: number;
  minRating?: number;
  amenities?: string;
}

export const hotelsService = {
  search: (params: HotelSearchParams) =>
    api.get('/hotels/search', { params }).then((r) => r.data.data),
  listForTrip: (tripId: string) => api.get(`/hotels/trip/${tripId}`).then((r) => r.data.data),
};
