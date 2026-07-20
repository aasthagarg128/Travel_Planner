import { api } from '@/lib/axios';
import type { Expense } from '@/types';

export interface ExpenseSummary {
  budget: number;
  spent: number;
  remaining: number;
  byCategory: Record<string, number>;
}

export const expensesService = {
  list: (tripId: string) => api.get<{ data: Expense[] }>(`/trips/${tripId}/expenses`).then((r) => r.data.data),
  summary: (tripId: string) =>
    api.get<{ data: ExpenseSummary }>(`/trips/${tripId}/expenses/summary`).then((r) => r.data.data),
  create: (tripId: string, payload: { category: string; amount: number; currency?: string }) =>
    api.post<{ data: Expense }>(`/trips/${tripId}/expenses`, payload).then((r) => r.data.data),
  remove: (tripId: string, id: string) => api.delete(`/trips/${tripId}/expenses/${id}`),
};
