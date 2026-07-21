import { Route, Routes } from 'react-router-dom';
import { AdminLayout } from '@/layouts/AdminLayout';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { PublicLayout } from '@/layouts/PublicLayout';
import { RouteGuard } from '@/layouts/RouteGuard';

import { About } from '@/pages/public/About';
import { Contact } from '@/pages/public/Contact';
import { ForgotPassword } from '@/pages/public/ForgotPassword';
import { Landing } from '@/pages/public/Landing';
import { Login } from '@/pages/public/Login';
import { NotFound } from '@/pages/public/NotFound';
import { OAuthCallback } from '@/pages/public/OAuthCallback';
import { Pricing } from '@/pages/public/Pricing';
import { PrivacyPolicy } from '@/pages/public/PrivacyPolicy';
import { Register } from '@/pages/public/Register';
import { Terms } from '@/pages/public/Terms';

import { AiChat } from '@/pages/app/AiChat';
import { AiTripResult } from '@/pages/app/AiTripResult';
import { CreateTrip } from '@/pages/app/CreateTrip';
import { Dashboard } from '@/pages/app/Dashboard';
import { ExpenseTracker } from '@/pages/app/ExpenseTracker';
import { Feedback } from '@/pages/app/Feedback';
import { HotelRecommendation } from '@/pages/app/HotelRecommendation';
import { Maps } from '@/pages/app/Maps';
import { Notifications } from '@/pages/app/Notifications';
import { OfflineDownload } from '@/pages/app/OfflineDownload';
import { Profile } from '@/pages/app/Profile';
import { RestaurantRecommendation } from '@/pages/app/RestaurantRecommendation';
import { SavedPlaces } from '@/pages/app/SavedPlaces';
import { Settings } from '@/pages/app/Settings';
import { TripDetails } from '@/pages/app/TripDetails';

import { AdminAiUsage } from '@/pages/admin/AdminAiUsage';
import { AdminAnalytics } from '@/pages/admin/AdminAnalytics';
import { AdminContentManagement } from '@/pages/admin/AdminContentManagement';
import { AdminDashboard } from '@/pages/admin/AdminDashboard';
import { AdminDestinations } from '@/pages/admin/AdminDestinations';
import { AdminHotels } from '@/pages/admin/AdminHotels';
import { AdminReports } from '@/pages/admin/AdminReports';
import { AdminRevenue } from '@/pages/admin/AdminRevenue';
import { AdminSupportTickets } from '@/pages/admin/AdminSupportTickets';
import { AdminSystemHealth } from '@/pages/admin/AdminSystemHealth';
import { AdminTrips } from '@/pages/admin/AdminTrips';
import { AdminUsers } from '@/pages/admin/AdminUsers';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/oauth-callback" element={<OAuthCallback />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
      </Route>

      <Route element={<RouteGuard />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/trips/new" element={<CreateTrip />} />
          <Route path="/trips/:tripId" element={<TripDetails />} />
          <Route path="/trips/:tripId/ai-result" element={<AiTripResult />} />
          <Route path="/ai-chat" element={<AiChat />} />
          <Route path="/hotels" element={<HotelRecommendation />} />
          <Route path="/restaurants" element={<RestaurantRecommendation />} />
          <Route path="/maps" element={<Maps />} />
          <Route path="/expenses" element={<ExpenseTracker />} />
          <Route path="/saved-places" element={<SavedPlaces />} />
          <Route path="/offline" element={<OfflineDownload />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/feedback" element={<Feedback />} />
        </Route>
      </Route>

      <Route element={<RouteGuard allowedRoles={['ADMIN', 'SUPPORT']} />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/trips" element={<AdminTrips />} />
          <Route path="/admin/revenue" element={<AdminRevenue />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="/admin/hotels" element={<AdminHotels />} />
          <Route path="/admin/destinations" element={<AdminDestinations />} />
          <Route path="/admin/reports" element={<AdminReports />} />
          <Route path="/admin/support-tickets" element={<AdminSupportTickets />} />
          <Route path="/admin/content" element={<AdminContentManagement />} />
          <Route path="/admin/ai-usage" element={<AdminAiUsage />} />
          <Route path="/admin/system-health" element={<AdminSystemHealth />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
