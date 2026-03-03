import { UserRole } from '@/types';
import AdminDashboard from './AdminDashboard';
import ManagerDashboard from './ManagerDashboard';
import DriverDashboard from './DriverDashboard';

interface DashboardHomeProps {
  role?: UserRole;
}

const DashboardHome = ({ role = 'super_admin' }: DashboardHomeProps) => {
  switch (role) {
    case 'super_admin':
    case 'admin':
      return <AdminDashboard />;
    case 'manager':
      return <ManagerDashboard />;
    case 'staff':
      return <DriverDashboard />;
    default:
      return <AdminDashboard />;
  }
};

export default DashboardHome;
