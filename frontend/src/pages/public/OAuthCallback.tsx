import { useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Loader } from '@/components/Loader';
import { tokenStorage } from '@/lib/tokenStorage';
import { fetchCurrentUser } from '@/store/authSlice';
import { useAppDispatch } from '@/store/hooks';

export function OAuthCallback() {
  const [searchParams] = useSearchParams();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    const accessToken = searchParams.get('accessToken');
    const refreshToken = searchParams.get('refreshToken');

    if (!accessToken || !refreshToken) {
      navigate('/login', { replace: true });
      return;
    }

    tokenStorage.setTokens(accessToken, refreshToken);
    dispatch(fetchCurrentUser())
      .unwrap()
      .then(() => navigate('/dashboard', { replace: true }))
      .catch(() => navigate('/login', { replace: true }));
  }, [searchParams, dispatch, navigate]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Loader />
    </div>
  );
}
