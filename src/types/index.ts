export type UserRole = 'super_admin' | 'admin' | 'manager' | 'staff';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  status: 'active' | 'inactive' | 'on_trip' | 'suspended';
  totalTrips: number;
  monthlyEarnings: number;
  rating: number;
  joinDate: string;
  vehicleType?: string;
}

export interface Trip {
  id: string;
  bookingId: string;
  driverId: string;
  driverName: string;
  customerName: string;
  customerPhone: string;
  type: 'city_round' | 'city_drop' | 'long_round' | 'premium';
  status: 'pending' | 'assigned' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
  pickupLocation: string;
  dropLocation: string;
  fare: number;
  distance?: number;
  startTime?: string;
  endTime?: string;
  createdAt: string;
}

export interface PayrollEntry {
  id: string;
  driverId: string;
  driverName: string;
  month: string;
  totalEarnings: number;
  incentives: number;
  bonuses: number;
  deductions: number;
  netPay: number;
  status: 'pending' | 'processed' | 'paid';
}

export interface DashboardStats {
  totalDrivers: number;
  activeDrivers: number;
  totalTripsToday: number;
  todayRevenue: number;
  pendingTrips: number;
  completedTrips: number;
}

export const ROLE_LABELS: Record<UserRole, string> = {
  super_admin: 'Super Admin',
  admin: 'Admin',
  manager: 'Manager',
  staff: 'Staff',
};

export const TRIP_TYPE_LABELS: Record<Trip['type'], string> = {
  city_round: 'City Round',
  city_drop: 'City Drop',
  long_round: 'Long Round',
  premium: 'Premium',
};

export const TRIP_STATUS_LABELS: Record<Trip['status'], string> = {
  pending: 'Pending',
  assigned: 'Assigned',
  accepted: 'Accepted',
  in_progress: 'In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export const DRIVER_STATUS_LABELS: Record<Driver['status'], string> = {
  active: 'Active',
  inactive: 'Inactive',
  on_trip: 'On Trip',
  suspended: 'Suspended',
};
