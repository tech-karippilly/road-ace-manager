import { useState } from 'react';
import { Search, Plus, UserPlus, Phone, Mail, Shield } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ROLE_LABELS, UserRole } from '@/types';
import StatusBadge from '@/components/StatusBadge';

interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  franchise: string;
  status: 'active' | 'inactive';
  joinDate: string;
}

const mockStaff: StaffMember[] = [
  { id: '1', name: 'Rajesh Kumar', email: 'rajesh@drybros.com', phone: '+91 98765 43210', role: 'admin', franchise: 'DRybros Central', status: 'active', joinDate: '2023-01-15' },
  { id: '2', name: 'Priya Sharma', email: 'priya@drybros.com', phone: '+91 98765 43211', role: 'manager', franchise: 'DRybros North', status: 'active', joinDate: '2023-03-20' },
  { id: '3', name: 'Amit Patel', email: 'amit@drybros.com', phone: '+91 98765 43212', role: 'manager', franchise: 'DRybros South', status: 'active', joinDate: '2023-06-10' },
  { id: '4', name: 'Sneha Reddy', email: 'sneha@drybros.com', phone: '+91 98765 43213', role: 'staff', franchise: 'DRybros Central', status: 'active', joinDate: '2023-09-01' },
  { id: '5', name: 'Vikram Singh', email: 'vikram@drybros.com', phone: '+91 98765 43214', role: 'staff', franchise: 'DRybros East', status: 'inactive', joinDate: '2023-11-05' },
];

const StaffPage = () => {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');

  const filtered = mockStaff.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.franchise.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'all' || s.role === roleFilter;
    return matchSearch && matchRole;
  });

  const getRoleBadgeVariant = (role: UserRole) => {
    switch (role) {
      case 'super_admin': return 'info' as const;
      case 'admin': return 'warning' as const;
      case 'manager': return 'success' as const;
      case 'staff': return 'neutral' as const;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Staff</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage team members and access roles</p>
        </div>
        <Button className="gap-2">
          <UserPlus className="w-4 h-4" />
          Add Staff
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search staff..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all', 'admin', 'manager', 'staff'].map((role) => (
            <Button
              key={role}
              variant={roleFilter === role ? 'default' : 'outline'}
              size="sm"
              onClick={() => setRoleFilter(role)}
            >
              {role === 'all' ? 'All' : ROLE_LABELS[role as UserRole] || role}
            </Button>
          ))}
        </div>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="px-4 py-3 font-medium text-muted-foreground">Name</th>
                <th className="px-4 py-3 font-medium text-muted-foreground">Contact</th>
                <th className="px-4 py-3 font-medium text-muted-foreground">Role</th>
                <th className="px-4 py-3 font-medium text-muted-foreground">Franchise</th>
                <th className="px-4 py-3 font-medium text-muted-foreground">Status</th>
                <th className="px-4 py-3 font-medium text-muted-foreground">Joined</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((staff) => (
                <tr key={staff.id} className="data-table-row">
                  <td className="px-4 py-3 font-medium">{staff.name}</td>
                  <td className="px-4 py-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Mail className="w-3 h-3" />
                        <span className="text-xs">{staff.email}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Phone className="w-3 h-3" />
                        <span className="text-xs">{staff.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge label={ROLE_LABELS[staff.role]} variant={getRoleBadgeVariant(staff.role)} />
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{staff.franchise}</td>
                  <td className="px-4 py-3">
                    <StatusBadge
                      label={staff.status}
                      variant={staff.status === 'active' ? 'success' : 'danger'}
                    />
                  </td>
                  <td className="px-4 py-3 text-muted-foreground font-mono text-xs">{staff.joinDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StaffPage;
