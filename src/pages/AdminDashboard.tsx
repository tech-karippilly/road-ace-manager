import { Users, MapPin, IndianRupee, TrendingUp, Clock, CheckCircle2, Building2, Star, AlertTriangle } from 'lucide-react';
import StatCard from '@/components/StatCard';
import StatusBadge from '@/components/StatusBadge';
import { mockStats, mockTrips, mockDrivers, mockPayroll } from '@/data/mockData';
import { TRIP_TYPE_LABELS } from '@/types';

const AdminDashboard = () => {
  const recentTrips = mockTrips.slice(0, 5);
  const topDrivers = mockDrivers.filter(d => d.status !== 'suspended').sort((a, b) => b.monthlyEarnings - a.monthlyEarnings).slice(0, 5);
  const pendingPayroll = mockPayroll.filter(p => p.status === 'pending');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Organization overview & operations</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard title="Total Drivers" value={mockStats.totalDrivers} icon={<Users className="w-5 h-5" />} variant="default" change="+3" />
        <StatCard title="Active Now" value={mockStats.activeDrivers} icon={<TrendingUp className="w-5 h-5" />} variant="success" change="+12" />
        <StatCard title="Trips Today" value={mockStats.totalTripsToday} icon={<MapPin className="w-5 h-5" />} variant="primary" change="+8%" />
        <StatCard title="Today's Revenue" value={`₹${mockStats.todayRevenue.toLocaleString('en-IN')}`} icon={<IndianRupee className="w-5 h-5" />} variant="primary" change="+15%" />
        <StatCard title="Pending" value={mockStats.pendingTrips} icon={<Clock className="w-5 h-5" />} variant="warning" />
        <StatCard title="Completed" value={mockStats.completedTrips} icon={<CheckCircle2 className="w-5 h-5" />} variant="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Franchise Performance */}
        <div className="glass-card rounded-xl overflow-hidden animate-fade-in">
          <div className="px-5 py-4 border-b border-border/50 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-primary" />
            <h3 className="font-semibold">Franchise Performance</h3>
          </div>
          <div className="divide-y divide-border/50">
            {[
              { name: 'Bangalore Central', trips: 142, revenue: 68500, drivers: 45 },
              { name: 'Whitefield Hub', trips: 98, revenue: 42300, drivers: 32 },
              { name: 'Electronic City', trips: 76, revenue: 35200, drivers: 28 },
            ].map((franchise) => (
              <div key={franchise.name} className="px-5 py-3.5 flex items-center justify-between hover:bg-secondary/20 transition-colors">
                <div>
                  <p className="text-sm font-medium">{franchise.name}</p>
                  <p className="text-xs text-muted-foreground">{franchise.drivers} drivers • {franchise.trips} trips</p>
                </div>
                <span className="text-sm font-mono font-semibold text-primary">₹{franchise.revenue.toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Payroll */}
        <div className="glass-card rounded-xl overflow-hidden animate-fade-in">
          <div className="px-5 py-4 border-b border-border/50 flex items-center gap-2">
            <IndianRupee className="w-4 h-4 text-primary" />
            <h3 className="font-semibold">Pending Payroll</h3>
          </div>
          <div className="divide-y divide-border/50">
            {pendingPayroll.map((entry) => (
              <div key={entry.id} className="px-5 py-3.5 flex items-center justify-between hover:bg-secondary/20 transition-colors">
                <div>
                  <p className="text-sm font-medium">{entry.driverName}</p>
                  <p className="text-xs text-muted-foreground">{entry.month}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-mono font-semibold">₹{entry.netPay.toLocaleString('en-IN')}</span>
                  <StatusBadge label="Pending" variant="warning" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Trips */}
        <div className="glass-card rounded-xl overflow-hidden animate-fade-in">
          <div className="px-5 py-4 border-b border-border/50">
            <h3 className="font-semibold">Recent Trips</h3>
          </div>
          <div className="divide-y divide-border/50">
            {recentTrips.map((trip) => (
              <div key={trip.id} className="px-5 py-3.5 flex items-center justify-between hover:bg-secondary/20 transition-colors">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium truncate">{trip.customerName}</span>
                    <span className="text-xs text-muted-foreground font-mono">{trip.bookingId}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 truncate">
                    {trip.pickupLocation} → {trip.dropLocation}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0 ml-3">
                  <StatusBadge
                    label={trip.status.replace('_', ' ')}
                    variant={
                      trip.status === 'completed' ? 'success' :
                      trip.status === 'in_progress' ? 'info' :
                      trip.status === 'pending' ? 'warning' :
                      trip.status === 'cancelled' ? 'danger' : 'neutral'
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Drivers */}
        <div className="glass-card rounded-xl overflow-hidden animate-fade-in">
          <div className="px-5 py-4 border-b border-border/50">
            <h3 className="font-semibold">Top Performing Drivers</h3>
          </div>
          <div className="divide-y divide-border/50">
            {topDrivers.map((driver, i) => (
              <div key={driver.id} className="px-5 py-3.5 flex items-center justify-between hover:bg-secondary/20 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center font-mono">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium">{driver.name}</p>
                    <p className="text-xs text-muted-foreground">{driver.totalTrips} trips • ⭐ {driver.rating}</p>
                  </div>
                </div>
                <span className="text-sm font-mono font-semibold text-primary">
                  ₹{driver.monthlyEarnings.toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
