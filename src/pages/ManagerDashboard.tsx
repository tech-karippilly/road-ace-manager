import { Users, MapPin, IndianRupee, TrendingUp, Clock, CheckCircle2, AlertTriangle, Star } from 'lucide-react';
import StatCard from '@/components/StatCard';
import StatusBadge from '@/components/StatusBadge';
import { mockStats, mockTrips, mockDrivers } from '@/data/mockData';

const ManagerDashboard = () => {
  const activeDrivers = mockDrivers.filter(d => d.status === 'active' || d.status === 'on_trip');
  const todayTrips = mockTrips;
  const pendingTrips = mockTrips.filter(t => t.status === 'pending');
  const inProgressTrips = mockTrips.filter(t => t.status === 'in_progress');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold">Manager Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Team performance & daily operations</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Active Drivers" value={activeDrivers.length} icon={<Users className="w-5 h-5" />} variant="success" />
        <StatCard title="Trips Today" value={todayTrips.length} icon={<MapPin className="w-5 h-5" />} variant="primary" />
        <StatCard title="Pending Trips" value={pendingTrips.length} icon={<Clock className="w-5 h-5" />} variant="warning" />
        <StatCard title="In Progress" value={inProgressTrips.length} icon={<TrendingUp className="w-5 h-5" />} variant="primary" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Assignments */}
        <div className="glass-card rounded-xl overflow-hidden animate-fade-in">
          <div className="px-5 py-4 border-b border-border/50 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-warning" />
            <h3 className="font-semibold">Pending Assignments</h3>
            <span className="ml-auto text-xs bg-warning/20 text-warning px-2 py-0.5 rounded-full font-medium">{pendingTrips.length} unassigned</span>
          </div>
          <div className="divide-y divide-border/50">
            {pendingTrips.length > 0 ? pendingTrips.map((trip) => (
              <div key={trip.id} className="px-5 py-3.5 hover:bg-secondary/20 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{trip.customerName}</span>
                      <span className="text-xs font-mono text-muted-foreground">{trip.bookingId}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">
                      {trip.pickupLocation} → {trip.dropLocation}
                    </p>
                  </div>
                  <span className="font-mono text-sm font-semibold">₹{trip.fare.toLocaleString('en-IN')}</span>
                </div>
              </div>
            )) : (
              <div className="px-5 py-8 text-center text-sm text-muted-foreground">
                <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-success" />
                All trips assigned!
              </div>
            )}
          </div>
        </div>

        {/* Driver Status */}
        <div className="glass-card rounded-xl overflow-hidden animate-fade-in">
          <div className="px-5 py-4 border-b border-border/50 flex items-center gap-2">
            <Users className="w-4 h-4 text-primary" />
            <h3 className="font-semibold">Driver Status</h3>
          </div>
          <div className="divide-y divide-border/50">
            {mockDrivers.map((driver) => (
              <div key={driver.id} className="px-5 py-3.5 flex items-center justify-between hover:bg-secondary/20 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${driver.status === 'active' ? 'bg-success' : driver.status === 'on_trip' ? 'bg-info' : driver.status === 'inactive' ? 'bg-muted-foreground' : 'bg-destructive'}`} />
                  <div>
                    <p className="text-sm font-medium">{driver.name}</p>
                    <p className="text-xs text-muted-foreground">{driver.phone}</p>
                  </div>
                </div>
                <StatusBadge
                  label={driver.status === 'on_trip' ? 'On Trip' : driver.status.charAt(0).toUpperCase() + driver.status.slice(1)}
                  variant={
                    driver.status === 'active' ? 'success' :
                    driver.status === 'on_trip' ? 'info' :
                    driver.status === 'suspended' ? 'danger' : 'neutral'
                  }
                />
              </div>
            ))}
          </div>
        </div>

        {/* Live Trips */}
        <div className="glass-card rounded-xl overflow-hidden animate-fade-in lg:col-span-2">
          <div className="px-5 py-4 border-b border-border/50 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            <h3 className="font-semibold">Live Trips</h3>
            <span className="ml-auto text-xs bg-info/20 text-info px-2 py-0.5 rounded-full font-medium">{inProgressTrips.length} active</span>
          </div>
          <div className="divide-y divide-border/50">
            {inProgressTrips.map((trip) => (
              <div key={trip.id} className="px-5 py-3.5 flex items-center justify-between hover:bg-secondary/20 transition-colors">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{trip.driverName}</span>
                    <span className="text-xs font-mono text-muted-foreground">{trip.bookingId}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 truncate">
                    {trip.customerName} • {trip.pickupLocation} → {trip.dropLocation}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0 ml-3">
                  <span className="font-mono text-sm font-semibold">₹{trip.fare.toLocaleString('en-IN')}</span>
                  <StatusBadge label="In Progress" variant="info" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
