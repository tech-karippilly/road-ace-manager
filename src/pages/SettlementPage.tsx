import { useState } from 'react';
import { Search, IndianRupee, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import StatusBadge from '@/components/StatusBadge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface Settlement {
  id: string;
  bookingId: string;
  driverName: string;
  customerName: string;
  tripDate: string;
  fare: number;
  cashCollected: number;
  amountToSettle: number;
  status: 'pending' | 'settled' | 'partial' | 'overdue';
  settledOn?: string;
  notes?: string;
}

const mockSettlements: Settlement[] = [
  { id: '1', bookingId: 'BK-005', driverName: 'Suresh Patel', customerName: 'Divya Nair', tripDate: '2026-03-03', fare: 400, cashCollected: 400, amountToSettle: 400, status: 'pending' },
  { id: '2', bookingId: 'BK-006', driverName: 'Deepak Yadav', customerName: 'Rahul Kapoor', tripDate: '2026-03-03', fare: 550, cashCollected: 550, amountToSettle: 550, status: 'settled', settledOn: '2026-03-03', notes: 'Settled at office' },
  { id: '3', bookingId: 'BK-020', driverName: 'Rajesh Kumar', customerName: 'Neha Gupta', tripDate: '2026-03-02', fare: 1200, cashCollected: 1200, amountToSettle: 1200, status: 'settled', settledOn: '2026-03-02' },
  { id: '4', bookingId: 'BK-022', driverName: 'Amit Sharma', customerName: 'Sanjay Rao', tripDate: '2026-03-02', fare: 800, cashCollected: 800, amountToSettle: 500, status: 'partial', notes: 'Partial payment, remaining ₹300' },
  { id: '5', bookingId: 'BK-025', driverName: 'Ravi Tiwari', customerName: 'Kavita Pillai', tripDate: '2026-03-01', fare: 2400, cashCollected: 2400, amountToSettle: 2400, status: 'overdue' },
  { id: '6', bookingId: 'BK-028', driverName: 'Arun Mishra', customerName: 'Deepa Mohan', tripDate: '2026-03-01', fare: 650, cashCollected: 650, amountToSettle: 650, status: 'pending' },
];

const SettlementPage = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [settlements, setSettlements] = useState(mockSettlements);
  const [settleDialogOpen, setSettleDialogOpen] = useState(false);
  const [selectedSettlement, setSelectedSettlement] = useState<Settlement | null>(null);
  const [settleAmount, setSettleAmount] = useState('');
  const [settleNotes, setSettleNotes] = useState('');

  const filtered = settlements.filter((s) => {
    const matchSearch =
      s.driverName.toLowerCase().includes(search.toLowerCase()) ||
      s.customerName.toLowerCase().includes(search.toLowerCase()) ||
      s.bookingId.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || s.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const statusVariant = (status: string) => {
    switch (status) {
      case 'settled': return 'success' as const;
      case 'pending': return 'warning' as const;
      case 'partial': return 'info' as const;
      case 'overdue': return 'danger' as const;
      default: return 'neutral' as const;
    }
  };

  const openSettleDialog = (settlement: Settlement) => {
    setSelectedSettlement(settlement);
    setSettleAmount(String(settlement.amountToSettle));
    setSettleNotes('');
    setSettleDialogOpen(true);
  };

  const handleSettle = () => {
    if (!selectedSettlement) return;
    const amount = parseFloat(settleAmount);
    setSettlements((prev) =>
      prev.map((s) =>
        s.id === selectedSettlement.id
          ? {
              ...s,
              status: amount >= s.amountToSettle ? 'settled' as const : 'partial' as const,
              settledOn: new Date().toISOString().split('T')[0],
              notes: settleNotes || s.notes,
              amountToSettle: Math.max(0, s.amountToSettle - amount),
            }
          : s
      )
    );
    setSettleDialogOpen(false);
  };

  const totalPending = settlements
    .filter((s) => s.status === 'pending' || s.status === 'overdue' || s.status === 'partial')
    .reduce((sum, s) => sum + s.amountToSettle, 0);

  const totalSettled = settlements
    .filter((s) => s.status === 'settled')
    .reduce((sum, s) => sum + s.cashCollected, 0);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold">Cash Settlement</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage cash-in-hand collections from drivers</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Collections', value: settlements.length, icon: IndianRupee, color: 'text-primary' },
          { label: 'Pending Amount', value: `₹${totalPending.toLocaleString('en-IN')}`, icon: Clock, color: 'text-warning' },
          { label: 'Settled Amount', value: `₹${totalSettled.toLocaleString('en-IN')}`, icon: CheckCircle, color: 'text-success' },
          { label: 'Overdue', value: settlements.filter((s) => s.status === 'overdue').length, icon: AlertTriangle, color: 'text-destructive' },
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
            placeholder="Search by driver, customer, booking..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-secondary/50 border-border/50"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all', 'pending', 'settled', 'partial', 'overdue'].map((s) => (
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
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Booking</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Driver</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Customer</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Trip Date</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Fare</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Cash Collected</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">To Settle</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Status</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((settlement) => (
                <tr key={settlement.id} className="data-table-row">
                  <td className="px-5 py-4 font-mono text-sm text-primary font-medium">{settlement.bookingId}</td>
                  <td className="px-5 py-4 text-sm font-medium">{settlement.driverName}</td>
                  <td className="px-5 py-4 text-sm">{settlement.customerName}</td>
                  <td className="px-5 py-4 text-sm text-muted-foreground">
                    {new Date(settlement.tripDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  </td>
                  <td className="px-5 py-4 font-mono text-sm">₹{settlement.fare.toLocaleString('en-IN')}</td>
                  <td className="px-5 py-4 font-mono text-sm">₹{settlement.cashCollected.toLocaleString('en-IN')}</td>
                  <td className="px-5 py-4 font-mono text-sm font-semibold">₹{settlement.amountToSettle.toLocaleString('en-IN')}</td>
                  <td className="px-5 py-4">
                    <StatusBadge
                      label={settlement.status.charAt(0).toUpperCase() + settlement.status.slice(1)}
                      variant={statusVariant(settlement.status)}
                    />
                  </td>
                  <td className="px-5 py-4">
                    {settlement.status !== 'settled' ? (
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 text-xs gap-1 text-success border-success/30 hover:bg-success/10"
                        onClick={() => openSettleDialog(settlement)}
                      >
                        <CheckCircle className="w-3 h-3" /> Settle
                      </Button>
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        {settlement.settledOn && new Date(settlement.settledOn).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Settle Dialog */}
      <Dialog open={settleDialogOpen} onOpenChange={setSettleDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Settle Cash Collection</DialogTitle>
          </DialogHeader>
          {selectedSettlement && (
            <div className="space-y-4 pt-2">
              <div className="glass-card rounded-lg p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Booking</span>
                  <span className="font-mono font-medium text-primary">{selectedSettlement.bookingId}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Driver</span>
                  <span className="font-medium">{selectedSettlement.driverName}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Cash Collected</span>
                  <span className="font-mono font-semibold">₹{selectedSettlement.cashCollected.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Amount to Settle</span>
                  <span className="font-mono font-bold text-primary">₹{selectedSettlement.amountToSettle.toLocaleString('en-IN')}</span>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Settlement Amount (₹)</Label>
                <Input
                  type="number"
                  value={settleAmount}
                  onChange={(e) => setSettleAmount(e.target.value)}
                  placeholder="Enter amount"
                />
              </div>
              <div className="space-y-2">
                <Label>Notes (optional)</Label>
                <Textarea
                  value={settleNotes}
                  onChange={(e) => setSettleNotes(e.target.value)}
                  placeholder="Add settlement notes..."
                />
              </div>
              <Button className="w-full font-semibold gap-2" onClick={handleSettle}>
                <CheckCircle className="w-4 h-4" />
                Confirm Settlement
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SettlementPage;
