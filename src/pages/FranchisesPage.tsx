import { useState } from 'react';
import { Search, Plus, Building2, MapPin, Users, TrendingUp } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import StatusBadge from '@/components/StatusBadge';

interface Franchise {
  id: string;
  name: string;
  location: string;
  manager: string;
  totalDrivers: number;
  activeDrivers: number;
  monthlyRevenue: number;
  status: 'active' | 'inactive' | 'pending';
}

const mockFranchises: Franchise[] = [
  { id: '1', name: 'DRybros Central', location: 'Downtown', manager: 'Rajesh Kumar', totalDrivers: 45, activeDrivers: 38, monthlyRevenue: 285000, status: 'active' },
  { id: '2', name: 'DRybros North', location: 'North Zone', manager: 'Priya Sharma', totalDrivers: 32, activeDrivers: 28, monthlyRevenue: 198000, status: 'active' },
  { id: '3', name: 'DRybros South', location: 'South District', manager: 'Amit Patel', totalDrivers: 28, activeDrivers: 22, monthlyRevenue: 165000, status: 'active' },
  { id: '4', name: 'DRybros East', location: 'East Area', manager: 'Sneha Reddy', totalDrivers: 15, activeDrivers: 10, monthlyRevenue: 82000, status: 'pending' },
  { id: '5', name: 'DRybros West', location: 'West Side', manager: 'Vikram Singh', totalDrivers: 20, activeDrivers: 0, monthlyRevenue: 0, status: 'inactive' },
];

const FranchisesPage = () => {
  const [search, setSearch] = useState('');

  const filtered = mockFranchises.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase()) ||
    f.location.toLowerCase().includes(search.toLowerCase()) ||
    f.manager.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusVariant = (status: Franchise['status']) => {
    switch (status) {
      case 'active': return 'success' as const;
      case 'inactive': return 'danger' as const;
      case 'pending': return 'warning' as const;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Franchises</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage franchise locations and performance</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Franchise
        </Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search franchises..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((franchise) => (
          <div key={franchise.id} className="glass-card rounded-xl p-5 space-y-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{franchise.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                    <MapPin className="w-3 h-3" />
                    {franchise.location}
                  </div>
                </div>
              </div>
              <StatusBadge label={franchise.status} variant={getStatusVariant(franchise.status)} />
            </div>

            <div className="text-sm text-muted-foreground">
              Manager: <span className="text-foreground font-medium">{franchise.manager}</span>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-border">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                  <Users className="w-3 h-3" />
                </div>
                <p className="text-lg font-bold font-mono">{franchise.totalDrivers}</p>
                <p className="text-xs text-muted-foreground">Drivers</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-success mb-1">
                  <Users className="w-3 h-3" />
                </div>
                <p className="text-lg font-bold font-mono">{franchise.activeDrivers}</p>
                <p className="text-xs text-muted-foreground">Active</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-primary mb-1">
                  <TrendingUp className="w-3 h-3" />
                </div>
                <p className="text-lg font-bold font-mono">₹{(franchise.monthlyRevenue / 1000).toFixed(0)}k</p>
                <p className="text-xs text-muted-foreground">Revenue</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FranchisesPage;
