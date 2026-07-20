import { api } from '@/lib/axios';
import type { Trip } from '@/types';

export const tripsService = {
  list: () => api.get<{ data: Trip[] }>('/trips').then((r) => r.data.data),
  get: (id: string) => api.get<{ data: Trip }>(`/trips/${id}`).then((r) => r.data.data),
  create: (payload: Partial<Trip>) => api.post<{ data: Trip }>('/trips', payload).then((r) => r.data.data),
  update: (id: string, payload: Partial<Trip>) =>
    api.patch<{ data: Trip }>(`/trips/${id}`, payload).then((r) => r.data.data),
  remove: (id: string) => api.delete(`/trips/${id}`),
};
