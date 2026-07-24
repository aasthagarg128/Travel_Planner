import {
  Bell,
  Building2,
  Download,
  Heart,
  LayoutDashboard,
  Map,
  MessageCircle,
  MessageSquare,
  PlaneTakeoff,
  Settings,
  User,
  UtensilsCrossed,
  Wallet,
} from 'lucide-react';
import { Outlet } from 'react-router-dom';
import { AppBackground } from '@/components/AppBackground';
import { Navbar } from '@/components/Navbar';
import { Sidebar, type SidebarLink } from '@/components/Sidebar';
import { useAuth } from '@/hooks/useAuth';

const links: SidebarLink[] = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Create Trip', to: '/trips/new', icon: PlaneTakeoff },
  { label: 'AI Chat', to: '/ai-chat', icon: MessageSquare },
  { label: 'Hotels', to: '/hotels', icon: Building2 },
  { label: 'Restaurants', to: '/restaurants', icon: UtensilsCrossed },
  { label: 'Maps', to: '/maps', icon: Map },
  { label: 'Expenses', to: '/expenses', icon: Wallet },
  { label: 'Saved Places', to: '/saved-places', icon: Heart },
  { label: 'Offline Download', to: '/offline', icon: Download },
  { label: 'Notifications', to: '/notifications', icon: Bell },
  { label: 'Profile', to: '/profile', icon: User },
  { label: 'Settings', to: '/settings', icon: Settings },
  { label: 'Feedback', to: '/feedback', icon: MessageCircle },
];

export function DashboardLayout() {
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen flex-col">
      <AppBackground />
      <Navbar user={user} />
      <div className="flex flex-1">
        <Sidebar links={links} />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
