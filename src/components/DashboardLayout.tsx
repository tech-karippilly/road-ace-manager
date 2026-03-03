import { ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  MapPin,
  Wallet,
  Settings,
  LogOut,
  Car,
  Shield,
  ChevronLeft,
  Menu,
  Bell,
  Building2,
  UserCheck,
  ClipboardList,
  UserCircle,
  Globe,
  CalendarOff,
  Star,
  IndianRupee,
} from 'lucide-react';
import { User, ROLE_LABELS } from '@/types';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface DashboardLayoutProps {
  children: ReactNode;
  user: User;
  onLogout: () => void;
}

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['super_admin', 'admin', 'manager', 'staff'] },
  { path: '/franchises', label: 'Franchises', icon: Building2, roles: ['super_admin', 'admin'] },
  { path: '/drivers', label: 'Drivers', icon: Users, roles: ['super_admin', 'admin', 'manager', 'staff'] },
  { path: '/staff', label: 'Staff', icon: UserCheck, roles: ['super_admin', 'admin', 'manager'] },
  { path: '/trips', label: 'Trips', icon: MapPin, roles: ['super_admin', 'admin', 'manager', 'staff'] },
  { path: '/trip-ratings', label: 'Trip Ratings', icon: Star, roles: ['super_admin', 'admin', 'manager'] },
  { path: '/settlement', label: 'Settlement', icon: IndianRupee, roles: ['super_admin', 'admin', 'manager'] },
  { path: '/attendance', label: 'Attendance', icon: ClipboardList, roles: ['super_admin', 'admin', 'manager', 'staff'] },
  { path: '/leave', label: 'Leave', icon: CalendarOff, roles: ['super_admin', 'admin', 'manager', 'staff'] },
  { path: '/payroll', label: 'Payroll', icon: Wallet, roles: ['super_admin', 'admin', 'manager'] },
  { path: '/profile', label: 'Profile', icon: UserCircle, roles: ['super_admin', 'admin', 'manager', 'staff'] },
  { path: '/settings', label: 'Settings', icon: Settings, roles: ['super_admin', 'admin'] },
  { path: '/global-settings', label: 'Global Settings', icon: Globe, roles: ['super_admin'] },
];

const DashboardLayout = ({ children, user, onLogout }: DashboardLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const filteredNav = navItems.filter((item) => item.roles.includes(user.role));

  return (
    <div className="min-h-screen flex bg-background">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:sticky top-0 left-0 h-screen z-50 flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300',
          collapsed ? 'w-[72px]' : 'w-64',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 h-16 border-b border-sidebar-border shrink-0">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <Car className="w-5 h-5 text-primary" />
          </div>
          {!collapsed && (
            <span className="font-bold text-lg tracking-tight text-foreground animate-slide-in-left">
              DRybros
            </span>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {filteredNav.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  setMobileOpen(false);
                }}
                className={cn(
                  'sidebar-item w-full',
                  isActive ? 'sidebar-item-active' : 'sidebar-item-inactive'
                )}
                title={collapsed ? item.label : undefined}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* User + Collapse */}
        <div className="border-t border-sidebar-border p-3 space-y-2">
          {!collapsed && (
            <div className="px-3 py-2">
              <p className="text-sm font-medium text-foreground truncate">{user.name}</p>
              <div className="flex items-center gap-1.5 mt-1">
                <Shield className="w-3 h-3 text-primary" />
                <span className="text-xs text-muted-foreground">{ROLE_LABELS[user.role]}</span>
              </div>
            </div>
          )}
          <button
            onClick={onLogout}
            className="sidebar-item sidebar-item-inactive w-full text-destructive hover:text-destructive"
            title={collapsed ? 'Logout' : undefined}
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="sidebar-item sidebar-item-inactive w-full hidden lg:flex"
          >
            <ChevronLeft className={cn('w-5 h-5 shrink-0 transition-transform', collapsed && 'rotate-180')} />
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 border-b border-border flex items-center justify-between px-4 lg:px-6 shrink-0 bg-card/50 backdrop-blur-sm sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </Button>
            <h2 className="text-lg font-semibold">
              {filteredNav.find((i) => i.path === location.pathname)?.label || 'DRybros'}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
            </Button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
