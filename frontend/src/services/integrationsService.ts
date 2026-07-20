import { api } from '@/lib/axios';

export interface DestinationPhoto {
  url: string | null;
  photographer: string | null;
  mocked: boolean;
}

export const integrationsService = {
  weather: (destination: string, startDate: string, endDate: string) =>
    api.get('/integrations/weather', { params: { destination, startDate, endDate } }).then((r) => r.data.data),
  nearby: (lat: number, lng: number, type: string) =>
    api.get('/integrations/maps/nearby', { params: { lat, lng, type } }).then((r) => r.data.data),
  flights: (origin: string, destination: string, date: string) =>
    api.get('/integrations/flights', { params: { origin, destination, date } }).then((r) => r.data.data),
  visa: (country: string) => api.get('/integrations/visa', { params: { country } }).then((r) => r.data.data),
  exchangeRate: (amount: number, from: string, to: string) =>
    api.get('/integrations/exchange-rate', { params: { amount, from, to } }).then((r) => r.data.data),
  photo: (query: string) =>
    api.get<{ data: DestinationPhoto }>('/integrations/photos', { params: { query } }).then((r) => r.data.data),
};
