import { useState } from 'react';
import { Search, Star, MessageSquare } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import StatusBadge from '@/components/StatusBadge';

interface TripRating {
  id: string;
  bookingId: string;
  driverName: string;
  customerName: string;
  tripDate: string;
  route: string;
  rating: number;
  feedback: string;
  category: 'excellent' | 'good' | 'average' | 'poor';
}

const mockRatings: TripRating[] = [
  { id: '1', bookingId: 'BK-005', driverName: 'Suresh Patel', customerName: 'Divya Nair', tripDate: '2026-03-03', route: 'Jayanagar → BTM Layout', rating: 5, feedback: 'Very polite and drove safely. Reached on time.', category: 'excellent' },
  { id: '2', bookingId: 'BK-006', driverName: 'Deepak Yadav', customerName: 'Rahul Kapoor', tripDate: '2026-03-03', route: 'HSR Layout → Marathahalli', rating: 4, feedback: 'Good ride, car was clean.', category: 'good' },
  { id: '3', bookingId: 'BK-010', driverName: 'Rajesh Kumar', customerName: 'Meera Iyer', tripDate: '2026-03-02', route: 'Whitefield → Electronic City', rating: 3, feedback: 'Took a longer route.', category: 'average' },
  { id: '4', bookingId: 'BK-012', driverName: 'Amit Sharma', customerName: 'Vikash Gupta', tripDate: '2026-03-02', route: 'MG Road → Airport', rating: 5, feedback: 'Excellent service, very professional.', category: 'excellent' },
  { id: '5', bookingId: 'BK-015', driverName: 'Ravi Tiwari', customerName: 'Ananya Das', tripDate: '2026-03-01', route: 'Koramangala → Indiranagar', rating: 2, feedback: 'Rude behavior, didn\'t follow directions.', category: 'poor' },
  { id: '6', bookingId: 'BK-018', driverName: 'Arun Mishra', customerName: 'Priya Sen', tripDate: '2026-03-01', route: 'JP Nagar → Bannerghatta', rating: 4, feedback: 'Comfortable ride, slightly late.', category: 'good' },
];

const TripRatingPage = () => {
  const [search, setSearch] = useState('');
  const [ratingFilter, setRatingFilter] = useState<string>('all');

  const filtered = mockRatings.filter((r) => {
    const matchSearch =
      r.driverName.toLowerCase().includes(search.toLowerCase()) ||
      r.customerName.toLowerCase().includes(search.toLowerCase()) ||
      r.bookingId.toLowerCase().includes(search.toLowerCase());
    const matchRating =
      ratingFilter === 'all' || r.category === ratingFilter;
    return matchSearch && matchRating;
  });

  const categoryVariant = (cat: string) => {
    switch (cat) {
      case 'excellent': return 'success' as const;
      case 'good': return 'info' as const;
      case 'average': return 'warning' as const;
      case 'poor': return 'danger' as const;
      default: return 'neutral' as const;
    }
  };

  const avgRating = mockRatings.length > 0
    ? (mockRatings.reduce((sum, r) => sum + r.rating, 0) / mockRatings.length).toFixed(1)
    : '0';

  const renderStars = (rating: number) => (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`w-3.5 h-3.5 ${s <= rating ? 'text-primary fill-primary' : 'text-muted-foreground/30'}`}
        />
      ))}
    </div>
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold">Trip Ratings</h1>
          <p className="text-sm text-muted-foreground mt-1">Customer feedback & driver ratings</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Ratings', value: mockRatings.length, icon: MessageSquare },
          { label: 'Avg Rating', value: avgRating, icon: Star },
          { label: 'Excellent', value: mockRatings.filter((r) => r.category === 'excellent').length, icon: Star },
          { label: 'Poor', value: mockRatings.filter((r) => r.category === 'poor').length, icon: Star },
        ].map((stat) => (
          <div key={stat.label} className="glass-card rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className="w-4 h-4 text-primary" />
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
          {['all', 'excellent', 'good', 'average', 'poor'].map((s) => (
            <Button
              key={s}
              variant={ratingFilter === s ? 'default' : 'outline'}
              size="sm"
              onClick={() => setRatingFilter(s)}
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
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Route</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Rating</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Feedback</th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Category</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((rating) => (
                <tr key={rating.id} className="data-table-row">
                  <td className="px-5 py-4 font-mono text-sm text-primary font-medium">{rating.bookingId}</td>
                  <td className="px-5 py-4 text-sm font-medium">{rating.driverName}</td>
                  <td className="px-5 py-4 text-sm">{rating.customerName}</td>
                  <td className="px-5 py-4 text-sm text-muted-foreground max-w-[180px] truncate">{rating.route}</td>
                  <td className="px-5 py-4">{renderStars(rating.rating)}</td>
                  <td className="px-5 py-4 max-w-[220px]">
                    <p className="text-sm text-muted-foreground truncate">{rating.feedback}</p>
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge label={rating.category.charAt(0).toUpperCase() + rating.category.slice(1)} variant={categoryVariant(rating.category)} />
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

export default TripRatingPage;
