import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { tokenStorage } from '@/lib/tokenStorage';
import { authService, type LoginPayload, type RegisterPayload } from '@/services/authService';
import type { User } from '@/types';

interface AuthState {
  user: User | null;
  status: 'idle' | 'loading' | 'authenticated' | 'error';
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  status: 'idle',
  error: null,
};

export const login = createAsyncThunk('auth/login', async (payload: LoginPayload) => {
  const tokens = await authService.login(payload);
  tokenStorage.setTokens(tokens.accessToken, tokens.refreshToken);
  return authService.me();
});

export const register = createAsyncThunk('auth/register', async (payload: RegisterPayload) => {
  const tokens = await authService.register(payload);
  tokenStorage.setTokens(tokens.accessToken, tokens.refreshToken);
  return authService.me();
});

export const fetchCurrentUser = createAsyncThunk('auth/me', async () => authService.me());

export const logout = createAsyncThunk('auth/logout', async () => {
  await authService.logout().catch(() => undefined);
  tokenStorage.clear();
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    const onPending = (state: AuthState) => {
      state.status = 'loading';
      state.error = null;
    };
    const onFulfilled = (state: AuthState, action: { payload: User }) => {
      state.status = 'authenticated';
      state.user = action.payload;
    };
    const onRejected = (state: AuthState, action: { error: { message?: string } }) => {
      state.status = 'error';
      state.user = null;
      state.error = action.error.message ?? 'Something went wrong';
    };

    builder
      .addCase(login.pending, onPending)
      .addCase(login.fulfilled, onFulfilled)
      .addCase(login.rejected, onRejected)
      .addCase(register.pending, onPending)
      .addCase(register.fulfilled, onFulfilled)
      .addCase(register.rejected, onRejected)
      .addCase(fetchCurrentUser.pending, onPending)
      .addCase(fetchCurrentUser.fulfilled, onFulfilled)
      .addCase(fetchCurrentUser.rejected, onRejected)
      .addCase(logout.fulfilled, (state) => {
        state.status = 'idle';
        state.user = null;
      });
  },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
