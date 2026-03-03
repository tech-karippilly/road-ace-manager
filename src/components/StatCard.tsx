import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  change?: string;
  variant?: 'default' | 'primary' | 'success' | 'warning';
}

const StatCard = ({ title, value, icon, change, variant = 'default' }: StatCardProps) => {
  return (
    <div
      className={cn(
        'glass-card rounded-xl p-5 animate-fade-in',
        variant === 'primary' && 'stat-glow border-primary/20'
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className="text-2xl font-bold font-mono mt-1 tracking-tight">{value}</p>
          {change && (
            <p
              className={cn(
                'text-xs font-medium mt-2',
                change.startsWith('+') ? 'text-success' : 'text-destructive'
              )}
            >
              {change} from yesterday
            </p>
          )}
        </div>
        <div className={cn(
          'w-10 h-10 rounded-lg flex items-center justify-center shrink-0',
          variant === 'primary' ? 'bg-primary/15 text-primary' :
          variant === 'success' ? 'bg-success/15 text-success' :
          variant === 'warning' ? 'bg-warning/15 text-warning' :
          'bg-secondary text-muted-foreground'
        )}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
