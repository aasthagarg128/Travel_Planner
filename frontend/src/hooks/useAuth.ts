import { useEffect } from 'react';
import { tokenStorage } from '@/lib/tokenStorage';
import { fetchCurrentUser } from '@/store/authSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useAuth() {
  const dispatch = useAppDispatch();
  const { user, status, error } = useAppSelector((state) => state.auth);

  const hasStoredToken = Boolean(tokenStorage.getAccessToken());

  useEffect(() => {
    if (status === 'idle' && hasStoredToken) {
      dispatch(fetchCurrentUser());
    }
  }, [status, hasStoredToken, dispatch]);

  return {
    user,
    isAuthenticated: status === 'authenticated',
    isLoading: status === 'loading' || (status === 'idle' && hasStoredToken),
    error,
  };
}
