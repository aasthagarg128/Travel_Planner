export type Role = 'GUEST' | 'TRAVELER' | 'PREMIUM' | 'ADMIN' | 'SUPPORT';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: Role;
  preferredLanguage: string;
  preferredCurrency: string;
}

export type TripStatus = 'DRAFT' | 'PLANNED' | 'ONGOING' | 'COMPLETED' | 'CANCELLED';

export interface Trip {
  id: string;
  userId: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  status: TripStatus;
  aiItinerary?: Record<string, unknown> | null;
}

export interface ItineraryItem {
  id: string;
  tripId: string;
  day: number;
  activity: string;
  startTime: string;
  endTime: string;
  location: string;
}

export interface Expense {
  id: string;
  tripId: string;
  category: string;
  amount: number;
  currency: string;
}

export interface AppNotification {
  id: string;
  type: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}
