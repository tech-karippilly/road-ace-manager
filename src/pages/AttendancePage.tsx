import { useState } from 'react';
import { Search, Calendar, Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import StatusBadge from '@/components/StatusBadge';

type AttendanceStatus = 'present' | 'absent' | 'half_day' | 'leave';

interface AttendanceRecord {
  id: string;
  driverName: string;
  date: string;
  checkIn: string | null;
  checkOut: string | null;
  status: AttendanceStatus;
  hoursWorked: number;
}

const mockAttendance: AttendanceRecord[] = [
  { id: '1', driverName: 'Mohammed Ali', date: '2024-01-15', checkIn: '08:00', checkOut: '18:30', status: 'present', hoursWorked: 10.5 },
  { id: '2', driverName: 'Suresh Nair', date: '2024-01-15', checkIn: '09:15', checkOut: '13:00', status: 'half_day', hoursWorked: 3.75 },
  { id: '3', driverName: 'Ramesh Gupta', date: '2024-01-15', checkIn: null, checkOut: null, status: 'absent', hoursWorked: 0 },
  { id: '4', driverName: 'Anil Sharma', date: '2024-01-15', checkIn: '07:45', checkOut: '19:00', status: 'present', hoursWorked: 11.25 },
  { id: '5', driverName: 'Kiran Reddy', date: '2024-01-15', checkIn: null, checkOut: null, status: 'leave', hoursWorked: 0 },
  { id: '6', driverName: 'Deepak Yadav', date: '2024-01-15', checkIn: '08:30', checkOut: '17:45', status: 'present', hoursWorked: 9.25 },
  { id: '7', driverName: 'Vijay Kumar', date: '2024-01-15', checkIn: '10:00', checkOut: '14:30', status: 'half_day', hoursWorked: 4.5 },
];

const statusLabels: Record<AttendanceStatus, string> = {
  present: 'Present',
  absent: 'Absent',
  half_day: 'Half Day',
  leave: 'On Leave',
};

const statusVariants: Record<AttendanceStatus, 'success' | 'danger' | 'warning' | 'info'> = {
  present: 'success',
  absent: 'danger',
  half_day: 'warning',
  leave: 'info',
};

const AttendancePage = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filtered = mockAttendance.filter((a) => {
    const matchSearch = a.driverName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const summary = {
    present: mockAttendance.filter((a) => a.status === 'present').length,
    absent: mockAttendance.filter((a) => a.status === 'absent').length,
    halfDay: mockAttendance.filter((a) => a.status === 'half_day').length,
    leave: mockAttendance.filter((a) => a.status === 'leave').length,
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Attendance</h1>
          <p className="text-sm text-muted-foreground mt-1">Track driver attendance and working hours</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>Today: Jan 15, 2024</span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card rounded-xl p-4 text-center">
          <CheckCircle2 className="w-5 h-5 text-success mx-auto mb-2" />
          <p className="text-2xl font-bold font-mono">{summary.present}</p>
          <p className="text-xs text-muted-foreground">Present</p>
        </div>
        <div className="glass-card rounded-xl p-4 text-center">
          <XCircle className="w-5 h-5 text-destructive mx-auto mb-2" />
          <p className="text-2xl font-bold font-mono">{summary.absent}</p>
          <p className="text-xs text-muted-foreground">Absent</p>
        </div>
        <div className="glass-card rounded-xl p-4 text-center">
          <AlertCircle className="w-5 h-5 text-warning mx-auto mb-2" />
          <p className="text-2xl font-bold font-mono">{summary.halfDay}</p>
          <p className="text-xs text-muted-foreground">Half Day</p>
        </div>
        <div className="glass-card rounded-xl p-4 text-center">
          <Calendar className="w-5 h-5 text-info mx-auto mb-2" />
          <p className="text-2xl font-bold font-mono">{summary.leave}</p>
          <p className="text-xs text-muted-foreground">On Leave</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search drivers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all', 'present', 'absent', 'half_day', 'leave'].map((s) => (
            <Button
              key={s}
              variant={statusFilter === s ? 'default' : 'outline'}
              size="sm"
              onClick={() => setStatusFilter(s)}
            >
              {s === 'all' ? 'All' : statusLabels[s as AttendanceStatus]}
            </Button>
          ))}
        </div>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="px-4 py-3 font-medium text-muted-foreground">Driver</th>
                <th className="px-4 py-3 font-medium text-muted-foreground">Status</th>
                <th className="px-4 py-3 font-medium text-muted-foreground">Check In</th>
                <th className="px-4 py-3 font-medium text-muted-foreground">Check Out</th>
                <th className="px-4 py-3 font-medium text-muted-foreground">Hours Worked</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((record) => (
                <tr key={record.id} className="data-table-row">
                  <td className="px-4 py-3 font-medium">{record.driverName}</td>
                  <td className="px-4 py-3">
                    <StatusBadge label={statusLabels[record.status]} variant={statusVariants[record.status]} />
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">
                    {record.checkIn ? (
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        {record.checkIn}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">
                    {record.checkOut ? (
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        {record.checkOut}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 font-mono font-medium">
                    {record.hoursWorked > 0 ? `${record.hoursWorked}h` : '—'}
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

export default AttendancePage;
