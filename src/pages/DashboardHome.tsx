import { Users, MapPin, IndianRupee, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';
import StatCard from '@/components/StatCard';
import StatusBadge from '@/components/StatusBadge';
import { mockStats, mockTrips, mockDrivers } from '@/data/mockData';
import { TRIP_TYPE_LABELS } from '@/types';

const DashboardHome = () => {
  const recentTrips = mockTrips.slice(0, 5);
  const topDrivers = mockDrivers.filter(d => d.status !== 'suspended').sort((a, b) => b.monthlyEarnings - a.monthlyEarnings).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard title="Total Drivers" value={mockStats.totalDrivers} icon={<Users className="w-5 h-5" />} variant="default" change="+3" />
        <StatCard title="Active Now" value={mockStats.activeDrivers} icon={<TrendingUp className="w-5 h-5" />} variant="success" change="+12" />
        <StatCard title="Trips Today" value={mockStats.totalTripsToday} icon={<MapPin className="w-5 h-5" />} variant="primary" change="+8%" />
        <StatCard title="Today's Revenue" value={`₹${mockStats.todayRevenue.toLocaleString('en-IN')}`} icon={<IndianRupee className="w-5 h-5" />} variant="primary" change="+15%" />
        <StatCard title="Pending" value={mockStats.pendingTrips} icon={<Clock className="w-5 h-5" />} variant="warning" />
        <StatCard title="Completed" value={mockStats.completedTrips} icon={<CheckCircle2 className="w-5 h-5" />} variant="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                  <span className="text-xs text-muted-foreground">{TRIP_TYPE_LABELS[trip.type]}</span>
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

export default DashboardHome;
