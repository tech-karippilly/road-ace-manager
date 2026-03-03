import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import { User } from "@/types";
import LoginPage from "./pages/LoginPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import DashboardLayout from "./components/DashboardLayout";
import DashboardHome from "./pages/DashboardHome";
import DriversPage from "./pages/DriversPage";
import TripsPage from "./pages/TripsPage";
import PayrollPage from "./pages/PayrollPage";
import SettingsPage from "./pages/SettingsPage";
import GlobalSettingsPage from "./pages/GlobalSettingsPage";
import FranchisesPage from "./pages/FranchisesPage";
import StaffPage from "./pages/StaffPage";
import AttendancePage from "./pages/AttendancePage";
import ProfilePage from "./pages/ProfilePage";
import LeavePage from "./pages/LeavePage";
import TripRatingPage from "./pages/TripRatingPage";
import SettlementPage from "./pages/SettlementPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [user, setUser] = useState<User | null>(null);
  const [authPage, setAuthPage] = useState<'login' | 'forgot' | 'reset'>('login');
  const handleLogin = (email: string, _password: string) => {
    // Demo login - creates a mock user
    setUser({
      id: '1',
      name: 'Admin User',
      email: email || 'admin@drybros.com',
      role: 'super_admin',
    });
  };

  const handleLogout = () => {
    setUser(null);
    setAuthPage('login');
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          {!user ? (
            <Routes>
              <Route path="*" element={
                authPage === 'forgot' ? (
                  <ForgotPasswordPage onBack={() => setAuthPage('login')} />
                ) : authPage === 'reset' ? (
                  <ResetPasswordPage onBackToLogin={() => setAuthPage('login')} />
                ) : (
                  <LoginPage
                    onLogin={handleLogin}
                    onForgotPassword={() => setAuthPage('forgot')}
                  />
                )
              } />
            </Routes>
          ) : (
            <DashboardLayout user={user} onLogout={handleLogout}>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<DashboardHome role={user.role} />} />
                <Route path="/franchises" element={<FranchisesPage />} />
                <Route path="/drivers" element={<DriversPage />} />
                <Route path="/staff" element={<StaffPage />} />
                <Route path="/trips" element={<TripsPage />} />
                <Route path="/trip-ratings" element={<TripRatingPage />} />
                <Route path="/settlement" element={<SettlementPage />} />
                <Route path="/attendance" element={<AttendancePage />} />
                <Route path="/leave" element={<LeavePage />} />
                <Route path="/payroll" element={<PayrollPage />} />
                <Route path="/profile" element={<ProfilePage user={user} />} />
                <Route path="/settings" element={<SettingsPage user={user} />} />
                <Route path="/global-settings" element={<GlobalSettingsPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </DashboardLayout>
          )}
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
