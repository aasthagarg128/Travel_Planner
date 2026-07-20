import { api } from '@/lib/axios';

export interface RestaurantSearchParams {
  cuisine?: string;
  price?: string;
  openNow?: boolean;
  dietary?: string;
}

export const restaurantsService = {
  search: (params: RestaurantSearchParams) =>
    api.get('/restaurants/search', { params }).then((r) => r.data.data),
};
