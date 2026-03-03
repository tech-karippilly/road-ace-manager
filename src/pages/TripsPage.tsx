import { useState } from 'react';
import { Search, Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import StatusBadge from '@/components/StatusBadge';
import { mockTrips } from '@/data/mockData';
import { TRIP_TYPE_LABELS, TRIP_STATUS_LABELS } from '@/types';

const TripsPage = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filtered = mockTrips.filter((t) => {
    const matchSearch =
      t.customerName.toLowerCase().includes(search.toLowerCase()) ||
      t.bookingId.toLowerCase().includes(search.toLowerCase()) ||
      t.driverName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || t.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const statusVariant = (status: string) => {
    switch (status) {
      case 'completed': return 'success' as const;
      case 'in_progress': return 'info' as const;
      case 'pending': return 'warning' as const;
      case 'assigned': case 'accepted': return 'neutral' as const;
      case 'cancelled': return 'danger' as const;
      default: return 'neutral' as const;
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold">Trip Management</h1>
          <p className="text-sm text-muted-foreground mt-1">{mockTrips.length} trips today</p>
        </div>
        <Button className="gap-2 font-semibold text-sm">
          <Plus className="w-4 h-4" />
          Create Booking
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search trips..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-secondary/50 border-border/50"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all', 'pending', 'assigned', 'in_progress', 'completed', 'cancelled'].map((s) => (
            <Button
              key={s}
              variant={statusFilter === s ? 'default' : 'outline'}
              size="sm"
              onClick={() => setStatusFilter(s)}
              className="text-xs capitalize"
            >
              {s === 'all' ? 'All' : s.replace('_', ' ')}
            </Button>
          ))}
        </div>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Booking</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Customer</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Driver</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Type</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Route</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Fare</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((trip) => (
                <tr key={trip.id} className="data-table-row cursor-pointer">
                  <td className="px-5 py-4 font-mono text-sm text-primary font-medium">{trip.bookingId}</td>
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium">{trip.customerName}</p>
                    <p className="text-xs text-muted-foreground font-mono">{trip.customerPhone}</p>
                  </td>
                  <td className="px-5 py-4 text-sm">
                    {trip.driverName || <span className="text-muted-foreground italic">Unassigned</span>}
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-xs font-medium bg-secondary px-2 py-1 rounded">
                      {TRIP_TYPE_LABELS[trip.type]}
                    </span>
                  </td>
                  <td className="px-5 py-4 max-w-[200px]">
                    <p className="text-xs text-muted-foreground truncate">{trip.pickupLocation}</p>
                    <p className="text-xs text-foreground truncate">→ {trip.dropLocation}</p>
                  </td>
                  <td className="px-5 py-4 font-mono text-sm font-semibold">₹{trip.fare.toLocaleString('en-IN')}</td>
                  <td className="px-5 py-4">
                    <StatusBadge label={TRIP_STATUS_LABELS[trip.status]} variant={statusVariant(trip.status)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TripsPage;
