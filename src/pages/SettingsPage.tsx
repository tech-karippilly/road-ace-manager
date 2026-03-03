import { Shield } from 'lucide-react';
import { User, ROLE_LABELS } from '@/types';

interface SettingsPageProps {
  user: User;
}

const SettingsPage = ({ user }: SettingsPageProps) => {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-xl font-bold">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">System configuration & account settings</p>
      </div>

      <div className="glass-card rounded-xl p-6 space-y-4">
        <h2 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Account</h2>
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-muted-foreground">Name</span>
            <span className="text-sm font-medium">{user.name}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-t border-border/50">
            <span className="text-sm text-muted-foreground">Email</span>
            <span className="text-sm font-medium">{user.email}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-t border-border/50">
            <span className="text-sm text-muted-foreground">Role</span>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">{ROLE_LABELS[user.role]}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card rounded-xl p-6 space-y-4">
        <h2 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Pricing Rules</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between py-2">
            <span className="text-muted-foreground">City Round</span>
            <span className="font-mono font-medium">₹400 / 3h + ₹100/hr</span>
          </div>
          <div className="flex justify-between py-2 border-t border-border/50">
            <span className="text-muted-foreground">City Drop</span>
            <span className="font-mono font-medium">₹500 / 20km / 2h</span>
          </div>
          <div className="flex justify-between py-2 border-t border-border/50">
            <span className="text-muted-foreground">Long Round</span>
            <span className="font-mono font-medium">₹450 / 3h + ₹100/hr</span>
          </div>
          <div className="flex justify-between py-2 border-t border-border/50">
            <span className="text-muted-foreground">Daily Target</span>
            <span className="font-mono font-medium text-primary">₹1,250</span>
          </div>
        </div>
      </div>

      <div className="glass-card rounded-xl p-6 space-y-4">
        <h2 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Penalty Rules</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between py-2">
            <span className="text-muted-foreground">Trip Cancelled</span>
            <span className="font-mono font-medium text-destructive">₹200</span>
          </div>
          <div className="flex justify-between py-2 border-t border-border/50">
            <span className="text-muted-foreground">Phone Not Answered</span>
            <span className="font-mono font-medium text-destructive">₹50</span>
          </div>
          <div className="flex justify-between py-2 border-t border-border/50">
            <span className="text-muted-foreground">Uninformed Leave</span>
            <span className="font-mono font-medium text-destructive">₹720</span>
          </div>
          <div className="flex justify-between py-2 border-t border-border/50">
            <span className="text-muted-foreground">Customer Complaint</span>
            <span className="font-mono font-medium text-destructive">₹250</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
