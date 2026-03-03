import { MapPin, IndianRupee, Clock, CheckCircle2, CalendarOff, Star } from 'lucide-react';
import StatCard from '@/components/StatCard';
import StatusBadge from '@/components/StatusBadge';
import { mockTrips } from '@/data/mockData';

const DriverDashboard = () => {
  // Simulated driver-specific data
  const driverName = 'Rajesh Kumar';
  const myTrips = mockTrips.filter(t => t.driverName === driverName || t.driverId === '1');
  const todayEarnings = myTrips.filter(t => t.status === 'completed').reduce((sum, t) => sum + t.fare, 0);
  const assignedTrips = myTrips.filter(t => t.status === 'assigned' || t.status === 'accepted');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold">Welcome, {driverName}</h1>
        <p className="text-sm text-muted-foreground mt-1">Your daily overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard title="Today's Trips" value={myTrips.length} icon={<MapPin className="w-5 h-5" />} variant="primary" />
        <StatCard title="Today's Earnings" value={`₹${todayEarnings.toLocaleString('en-IN')}`} icon={<IndianRupee className="w-5 h-5" />} variant="success" />
        <StatCard title="Pending" value={assignedTrips.length} icon={<Clock className="w-5 h-5" />} variant="warning" />
        <StatCard title="Completed" value={myTrips.filter(t => t.status === 'completed').length} icon={<CheckCircle2 className="w-5 h-5" />} variant="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Trips */}
        <div className="glass-card rounded-xl overflow-hidden animate-fade-in lg:col-span-2">
          <div className="px-5 py-4 border-b border-border/50 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            <h3 className="font-semibold">Today's Trips</h3>
          </div>
          {myTrips.length > 0 ? (
            <div className="divide-y divide-border/50">
              {myTrips.map((trip) => (
                <div key={trip.id} className="px-5 py-4 hover:bg-secondary/20 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{trip.customerName}</span>
                        <span className="text-xs font-mono text-muted-foreground">{trip.bookingId}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        📍 {trip.pickupLocation}
                      </p>
                      <p className="text-xs text-foreground mt-0.5">
                        → {trip.dropLocation}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 shrink-0 ml-4">
                      <span className="font-mono text-sm font-semibold text-primary">₹{trip.fare.toLocaleString('en-IN')}</span>
                      <StatusBadge
                        label={trip.status.replace('_', ' ')}
                        variant={
                          trip.status === 'completed' ? 'success' :
                          trip.status === 'in_progress' ? 'info' :
                          trip.status === 'pending' ? 'warning' :
                          trip.status === 'assigned' ? 'neutral' : 'neutral'
                        }
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-5 py-12 text-center text-sm text-muted-foreground">
              <MapPin className="w-8 h-8 mx-auto mb-2 text-muted-foreground/50" />
              No trips assigned today
            </div>
          )}
        </div>

        {/* Attendance Summary */}
        <div className="glass-card rounded-xl overflow-hidden animate-fade-in">
          <div className="px-5 py-4 border-b border-border/50 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-primary" />
            <h3 className="font-semibold">Attendance This Month</h3>
          </div>
          <div className="p-5 space-y-4">
            {[
              { label: 'Days Present', value: 22, total: 25, color: 'bg-success' },
              { label: 'Days Absent', value: 1, total: 25, color: 'bg-destructive' },
              { label: 'Leaves Taken', value: 2, total: 25, color: 'bg-warning' },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="font-semibold">{item.value}/{item.total}</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color} rounded-full transition-all`}
                    style={{ width: `${(item.value / item.total) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leave Balance */}
        <div className="glass-card rounded-xl overflow-hidden animate-fade-in">
          <div className="px-5 py-4 border-b border-border/50 flex items-center gap-2">
            <CalendarOff className="w-4 h-4 text-primary" />
            <h3 className="font-semibold">Leave Balance</h3>
          </div>
          <div className="p-5 grid grid-cols-2 gap-4">
            {[
              { type: 'Casual', used: 2, total: 12 },
              { type: 'Sick', used: 1, total: 6 },
              { type: 'Emergency', used: 0, total: 3 },
              { type: 'Planned', used: 0, total: 5 },
            ].map((leave) => (
              <div key={leave.type} className="bg-secondary/30 rounded-lg p-3 text-center">
                <p className="text-xs text-muted-foreground font-medium">{leave.type}</p>
                <p className="text-lg font-bold mt-1">{leave.total - leave.used}</p>
                <p className="text-xs text-muted-foreground">{leave.used} used of {leave.total}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverDashboard;
