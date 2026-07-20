import { api } from '@/lib/axios';
import type { AppNotification } from '@/types';

export const notificationsService = {
  list: () => api.get<{ data: AppNotification[] }>('/notifications').then((r) => r.data.data),
  markRead: (id: string) => api.patch(`/notifications/${id}/read`),
};
