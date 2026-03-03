import { useState } from 'react';
import { Search, Plus, Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import StatusBadge from '@/components/StatusBadge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface LeaveRequest {
  id: string;
  driverId: string;
  driverName: string;
  leaveType: 'casual' | 'sick' | 'emergency' | 'planned';
  fromDate: string;
  toDate: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  appliedOn: string;
}

const LEAVE_TYPE_LABELS: Record<string, string> = {
  casual: 'Casual Leave',
  sick: 'Sick Leave',
  emergency: 'Emergency',
  planned: 'Planned Leave',
};

const mockLeaves: LeaveRequest[] = [
  { id: '1', driverId: '1', driverName: 'Rajesh Kumar', leaveType: 'casual', fromDate: '2026-03-05', toDate: '2026-03-06', reason: 'Family function', status: 'approved', appliedOn: '2026-03-01' },
  { id: '2', driverId: '2', driverName: 'Amit Sharma', leaveType: 'sick', fromDate: '2026-03-04', toDate: '2026-03-04', reason: 'Feeling unwell', status: 'pending', appliedOn: '2026-03-03' },
  { id: '3', driverId: '3', driverName: 'Suresh Patel', leaveType: 'emergency', fromDate: '2026-03-03', toDate: '2026-03-03', reason: 'Medical emergency at home', status: 'approved', appliedOn: '2026-03-03' },
  { id: '4', driverId: '6', driverName: 'Deepak Yadav', leaveType: 'planned', fromDate: '2026-03-10', toDate: '2026-03-12', reason: 'Going to hometown', status: 'pending', appliedOn: '2026-03-02' },
  { id: '5', driverId: '7', driverName: 'Ravi Tiwari', leaveType: 'casual', fromDate: '2026-02-28', toDate: '2026-02-28', reason: 'Personal work', status: 'rejected', appliedOn: '2026-02-26' },
  { id: '6', driverId: '8', driverName: 'Arun Mishra', leaveType: 'sick', fromDate: '2026-03-01', toDate: '2026-03-02', reason: 'Fever and cold', status: 'approved', appliedOn: '2026-02-28' },
];

const LeavePage = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [leaves, setLeaves] = useState(mockLeaves);
  const [dialogOpen, setDialogOpen] = useState(false);

  const filtered = leaves.filter((l) => {
    const matchSearch =
      l.driverName.toLowerCase().includes(search.toLowerCase()) ||
      l.reason.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || l.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const statusVariant = (status: string) => {
    switch (status) {
      case 'approved': return 'success' as const;
      case 'pending': return 'warning' as const;
      case 'rejected': return 'danger' as const;
      default: return 'neutral' as const;
    }
  };

  const handleAction = (id: string, action: 'approved' | 'rejected') => {
    setLeaves((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status: action } : l))
    );
  };

  const getDayCount = (from: string, to: string) => {
    const diff = new Date(to).getTime() - new Date(from).getTime();
    return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)) + 1);
  };

  const stats = {
    total: leaves.length,
    pending: leaves.filter((l) => l.status === 'pending').length,
    approved: leaves.filter((l) => l.status === 'approved').length,
    rejected: leaves.filter((l) => l.status === 'rejected').length,
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold">Leave Management</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage driver leave requests</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 font-semibold text-sm">
              <Plus className="w-4 h-4" />
              Apply Leave
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Apply for Leave</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label>Driver</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select driver" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Rajesh Kumar</SelectItem>
                    <SelectItem value="2">Amit Sharma</SelectItem>
                    <SelectItem value="3">Suresh Patel</SelectItem>
                    <SelectItem value="6">Deepak Yadav</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Leave Type</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="casual">Casual Leave</SelectItem>
                    <SelectItem value="sick">Sick Leave</SelectItem>
                    <SelectItem value="emergency">Emergency</SelectItem>
                    <SelectItem value="planned">Planned Leave</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>From Date</Label>
                  <Input type="date" />
                </div>
                <div className="space-y-2">
                  <Label>To Date</Label>
                  <Input type="date" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Reason</Label>
                <Textarea placeholder="Enter reason for leave..." />
              </div>
              <Button className="w-full font-semibold" onClick={() => setDialogOpen(false)}>
                Submit Request
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Requests', value: stats.total, icon: Calendar, color: 'text-primary' },
          { label: 'Pending', value: stats.pending, icon: Clock, color: 'text-warning' },
          { label: 'Approved', value: stats.approved, icon: CheckCircle, color: 'text-success' },
          { label: 'Rejected', value: stats.rejected, icon: XCircle, color: 'text-destructive' },
        ].map((stat) => (
          <div key={stat.label} className="glass-card rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
              <span className="text-xs text-muted-foreground font-medium">{stat.label}</span>
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by driver or reason..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-secondary/50 border-border/50"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all', 'pending', 'approved', 'rejected'].map((s) => (
            <Button
              key={s}
              variant={statusFilter === s ? 'default' : 'outline'}
              size="sm"
              onClick={() => setStatusFilter(s)}
              className="text-xs capitalize"
            >
              {s === 'all' ? 'All' : s}
            </Button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Driver</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Leave Type</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Duration</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Reason</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Applied On</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Status</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((leave) => (
                <tr key={leave.id} className="data-table-row">
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium">{leave.driverName}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-xs font-medium bg-secondary px-2 py-1 rounded">
                      {LEAVE_TYPE_LABELS[leave.leaveType]}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm">{new Date(leave.fromDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
                    <p className="text-xs text-muted-foreground">
                      {getDayCount(leave.fromDate, leave.toDate)} day{getDayCount(leave.fromDate, leave.toDate) > 1 ? 's' : ''}
                    </p>
                  </td>
                  <td className="px-5 py-4 max-w-[200px]">
                    <p className="text-sm text-muted-foreground truncate">{leave.reason}</p>
                  </td>
                  <td className="px-5 py-4 text-sm text-muted-foreground">
                    {new Date(leave.appliedOn).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge label={leave.status.charAt(0).toUpperCase() + leave.status.slice(1)} variant={statusVariant(leave.status)} />
                  </td>
                  <td className="px-5 py-4">
                    {leave.status === 'pending' ? (
                      <div className="flex gap-1.5">
                        <Button size="sm" variant="outline" className="h-7 text-xs gap-1 text-success border-success/30 hover:bg-success/10" onClick={() => handleAction(leave.id, 'approved')}>
                          <CheckCircle className="w-3 h-3" /> Approve
                        </Button>
                        <Button size="sm" variant="outline" className="h-7 text-xs gap-1 text-destructive border-destructive/30 hover:bg-destructive/10" onClick={() => handleAction(leave.id, 'rejected')}>
                          <XCircle className="w-3 h-3" /> Reject
                        </Button>
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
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

export default LeavePage;
