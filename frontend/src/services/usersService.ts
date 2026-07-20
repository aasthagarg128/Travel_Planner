import { api } from '@/lib/axios';
import type { User } from '@/types';

export const usersService = {
  me: () => api.get<{ data: User }>('/users/me').then((r) => r.data.data),
  update: (payload: Partial<Pick<User, 'name' | 'avatar' | 'preferredLanguage' | 'preferredCurrency'>>) =>
    api.patch<{ data: User }>('/users/me', payload).then((r) => r.data.data),
};
