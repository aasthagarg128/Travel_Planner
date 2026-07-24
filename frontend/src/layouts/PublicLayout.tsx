import { Outlet } from 'react-router-dom';
import { AppBackground } from '@/components/AppBackground';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { useAuth } from '@/hooks/useAuth';

export function PublicLayout() {
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen flex-col">
      <AppBackground />
      <Navbar user={user} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
