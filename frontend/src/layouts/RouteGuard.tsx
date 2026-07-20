import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { Loader } from '@/components/Loader';
import { useAuth } from '@/hooks/useAuth';
import type { Role } from '@/types';

interface RouteGuardProps {
  allowedRoles?: Role[];
}

export function RouteGuard({ allowedRoles }: RouteGuardProps) {
  const { user, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <Loader />;

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
