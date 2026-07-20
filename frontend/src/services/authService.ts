import { api } from '@/lib/axios';
import type { AuthTokens, User } from '@/types';

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export const authService = {
  register: (payload: RegisterPayload) =>
    api.post<{ data: AuthTokens }>('/auth/register', payload).then((r) => r.data.data),

  login: (payload: LoginPayload) =>
    api.post<{ data: AuthTokens }>('/auth/login', payload).then((r) => r.data.data),

  logout: () => api.post('/auth/logout'),

  me: () => api.get<{ data: User }>('/auth/me').then((r) => r.data.data),
};
