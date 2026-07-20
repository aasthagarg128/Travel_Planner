import { api } from '@/lib/axios';

export interface GenerateItineraryPayload {
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  interests?: string[];
  accommodation?: string;
  transport?: string;
  diet?: string;
  accessibility?: string;
}

export const aiService = {
  generateItinerary: (payload: GenerateItineraryPayload) =>
    api.post('/ai/itinerary', payload).then((r) => r.data.data),
  chat: (message: string, tripId?: string) =>
    api.post('/ai/chat', { message, tripId }).then((r) => r.data.data),
  predictBudget: (destination: string, days: number, travelStyle: string) =>
    api.post('/ai/budget', { destination, days, travelStyle }).then((r) => r.data.data),
  packingList: (destination: string, days: number, activities?: string, medicalNeeds?: string) =>
    api.post('/ai/packing-list', { destination, days, activities, medicalNeeds }).then((r) => r.data.data),
};
