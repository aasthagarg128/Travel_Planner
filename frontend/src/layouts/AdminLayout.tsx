import {
  Activity,
  BarChart3,
  Building2,
  DollarSign,
  FileText,
  Globe,
  LayoutDashboard,
  LifeBuoy,
  Sparkles,
  Users,
} from 'lucide-react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Sidebar, type SidebarLink } from '@/components/Sidebar';
import { useAuth } from '@/hooks/useAuth';

const links: SidebarLink[] = [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard },
  { label: 'Users', to: '/admin/users', icon: Users },
  { label: 'Trips', to: '/admin/trips', icon: Globe },
  { label: 'Revenue', to: '/admin/revenue', icon: DollarSign },
  { label: 'Analytics', to: '/admin/analytics', icon: BarChart3 },
  { label: 'Hotels', to: '/admin/hotels', icon: Building2 },
  { label: 'Destinations', to: '/admin/destinations', icon: Globe },
  { label: 'Reports', to: '/admin/reports', icon: FileText },
  { label: 'Support Tickets', to: '/admin/support-tickets', icon: LifeBuoy },
  { label: 'Content', to: '/admin/content', icon: FileText },
  { label: 'AI Usage', to: '/admin/ai-usage', icon: Sparkles },
  { label: 'System Health', to: '/admin/system-health', icon: Activity },
];

export function AdminLayout() {
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen flex-col">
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
