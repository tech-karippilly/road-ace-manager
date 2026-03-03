import { Driver, Trip, PayrollEntry, DashboardStats } from '@/types';

export const mockStats: DashboardStats = {
  totalDrivers: 248,
  activeDrivers: 186,
  totalTripsToday: 342,
  todayRevenue: 156800,
  pendingTrips: 23,
  completedTrips: 289,
};

export const mockDrivers: Driver[] = [
  { id: '1', name: 'Rajesh Kumar', phone: '+91 98765 43210', status: 'active', totalTrips: 1245, monthlyEarnings: 32500, rating: 4.8, joinDate: '2024-03-15' },
  { id: '2', name: 'Amit Sharma', phone: '+91 87654 32109', status: 'on_trip', totalTrips: 987, monthlyEarnings: 28900, rating: 4.6, joinDate: '2024-05-20' },
  { id: '3', name: 'Suresh Patel', phone: '+91 76543 21098', status: 'active', totalTrips: 1567, monthlyEarnings: 35200, rating: 4.9, joinDate: '2023-11-10' },
  { id: '4', name: 'Vikram Singh', phone: '+91 65432 10987', status: 'inactive', totalTrips: 432, monthlyEarnings: 12400, rating: 4.2, joinDate: '2024-08-01' },
  { id: '5', name: 'Manoj Verma', phone: '+91 54321 09876', status: 'suspended', totalTrips: 876, monthlyEarnings: 0, rating: 3.8, joinDate: '2024-01-25' },
  { id: '6', name: 'Deepak Yadav', phone: '+91 43210 98765', status: 'active', totalTrips: 2134, monthlyEarnings: 38700, rating: 4.7, joinDate: '2023-06-12' },
  { id: '7', name: 'Ravi Tiwari', phone: '+91 32109 87654', status: 'on_trip', totalTrips: 654, monthlyEarnings: 22100, rating: 4.4, joinDate: '2024-09-05' },
  { id: '8', name: 'Arun Mishra', phone: '+91 21098 76543', status: 'active', totalTrips: 1890, monthlyEarnings: 34600, rating: 4.5, joinDate: '2023-08-18' },
];

export const mockTrips: Trip[] = [
  { id: '1', bookingId: 'BK-001', driverId: '2', driverName: 'Amit Sharma', customerName: 'Priya Mehta', customerPhone: '+91 99887 76655', type: 'city_round', status: 'in_progress', pickupLocation: 'Koramangala, Bangalore', dropLocation: 'Indiranagar, Bangalore', fare: 480, distance: 12, startTime: '2026-03-03T09:30:00', createdAt: '2026-03-03T09:15:00' },
  { id: '2', bookingId: 'BK-002', driverId: '7', driverName: 'Ravi Tiwari', customerName: 'Arjun Reddy', customerPhone: '+91 88776 65544', type: 'city_drop', status: 'in_progress', pickupLocation: 'Whitefield, Bangalore', dropLocation: 'MG Road, Bangalore', fare: 650, distance: 22, startTime: '2026-03-03T10:00:00', createdAt: '2026-03-03T09:45:00' },
  { id: '3', bookingId: 'BK-003', driverId: '', driverName: '', customerName: 'Sneha Joshi', customerPhone: '+91 77665 54433', type: 'long_round', status: 'pending', pickupLocation: 'Electronic City, Bangalore', dropLocation: 'Mysore', fare: 2400, distance: 150, createdAt: '2026-03-03T10:20:00' },
  { id: '4', bookingId: 'BK-004', driverId: '1', driverName: 'Rajesh Kumar', customerName: 'Kiran Desai', customerPhone: '+91 66554 43322', type: 'premium', status: 'assigned', pickupLocation: 'JP Nagar, Bangalore', dropLocation: 'Airport', fare: 1800, distance: 40, createdAt: '2026-03-03T10:30:00' },
  { id: '5', bookingId: 'BK-005', driverId: '3', driverName: 'Suresh Patel', customerName: 'Divya Nair', customerPhone: '+91 55443 32211', type: 'city_round', status: 'completed', pickupLocation: 'Jayanagar, Bangalore', dropLocation: 'BTM Layout, Bangalore', fare: 400, distance: 8, startTime: '2026-03-03T07:00:00', endTime: '2026-03-03T09:30:00', createdAt: '2026-03-03T06:45:00' },
  { id: '6', bookingId: 'BK-006', driverId: '6', driverName: 'Deepak Yadav', customerName: 'Rahul Kapoor', customerPhone: '+91 44332 21100', type: 'city_drop', status: 'completed', pickupLocation: 'HSR Layout, Bangalore', dropLocation: 'Marathahalli, Bangalore', fare: 550, distance: 15, startTime: '2026-03-03T08:15:00', endTime: '2026-03-03T09:45:00', createdAt: '2026-03-03T08:00:00' },
];

export const mockPayroll: PayrollEntry[] = [
  { id: '1', driverId: '1', driverName: 'Rajesh Kumar', month: 'February 2026', totalEarnings: 32500, incentives: 4200, bonuses: 3000, deductions: 1500, netPay: 38200, status: 'paid' },
  { id: '2', driverId: '2', driverName: 'Amit Sharma', month: 'February 2026', totalEarnings: 28900, incentives: 2800, bonuses: 500, deductions: 1200, netPay: 31000, status: 'paid' },
  { id: '3', driverId: '3', driverName: 'Suresh Patel', month: 'February 2026', totalEarnings: 35200, incentives: 5100, bonuses: 5000, deductions: 800, netPay: 44500, status: 'processed' },
  { id: '4', driverId: '6', driverName: 'Deepak Yadav', month: 'February 2026', totalEarnings: 38700, incentives: 6200, bonuses: 5000, deductions: 500, netPay: 49400, status: 'pending' },
  { id: '5', driverId: '8', driverName: 'Arun Mishra', month: 'February 2026', totalEarnings: 34600, incentives: 4800, bonuses: 3000, deductions: 1000, netPay: 41400, status: 'pending' },
];
