import StatusBadge from '@/components/StatusBadge';
import { mockPayroll } from '@/data/mockData';

const PayrollPage = () => {
  const totalPayout = mockPayroll.reduce((sum, p) => sum + p.netPay, 0);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold">Payroll</h1>
          <p className="text-sm text-muted-foreground mt-1">February 2026 • Total Payout: <span className="font-mono font-semibold text-primary">₹{totalPayout.toLocaleString('en-IN')}</span></p>
        </div>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Driver</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Earnings</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Incentives</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Bonuses</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Deductions</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Net Pay</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockPayroll.map((entry) => (
                <tr key={entry.id} className="data-table-row">
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium">{entry.driverName}</p>
                    <p className="text-xs text-muted-foreground">{entry.month}</p>
                  </td>
                  <td className="px-5 py-4 font-mono text-sm">₹{entry.totalEarnings.toLocaleString('en-IN')}</td>
                  <td className="px-5 py-4 font-mono text-sm text-success">+₹{entry.incentives.toLocaleString('en-IN')}</td>
                  <td className="px-5 py-4 font-mono text-sm text-primary">+₹{entry.bonuses.toLocaleString('en-IN')}</td>
                  <td className="px-5 py-4 font-mono text-sm text-destructive">-₹{entry.deductions.toLocaleString('en-IN')}</td>
                  <td className="px-5 py-4 font-mono text-sm font-bold">₹{entry.netPay.toLocaleString('en-IN')}</td>
                  <td className="px-5 py-4">
                    <StatusBadge
                      label={entry.status.charAt(0).toUpperCase() + entry.status.slice(1)}
                      variant={entry.status === 'paid' ? 'success' : entry.status === 'processed' ? 'info' : 'warning'}
                    />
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

export default PayrollPage;
