import { User as UserIcon, Mail, Shield, Building2, Calendar, Edit } from 'lucide-react';
import { User, ROLE_LABELS } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import StatusBadge from '@/components/StatusBadge';

interface ProfilePageProps {
  user: User;
}

const ProfilePage = ({ user }: ProfilePageProps) => {
  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">Profile</h1>
        <p className="text-sm text-muted-foreground mt-1">View and manage your account details</p>
      </div>

      {/* Profile Header */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-start gap-5">
          <div className="w-20 h-20 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <UserIcon className="w-10 h-10 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-bold">{user.name}</h2>
            <div className="flex items-center gap-2 mt-1.5">
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{user.email}</span>
            </div>
            <div className="flex items-center gap-3 mt-3">
              <StatusBadge label={ROLE_LABELS[user.role]} variant="info" />
            </div>
          </div>
          <Button variant="outline" size="sm" className="gap-1.5 shrink-0">
            <Edit className="w-3.5 h-3.5" />
            Edit
          </Button>
        </div>
      </div>

      {/* Account Details */}
      <div className="glass-card rounded-xl p-6 space-y-5">
        <h3 className="text-lg font-semibold">Account Details</h3>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label className="text-muted-foreground text-xs">Full Name</Label>
            <Input value={user.name} readOnly className="bg-muted/50" />
          </div>
          <div className="space-y-2">
            <Label className="text-muted-foreground text-xs">Email Address</Label>
            <Input value={user.email} readOnly className="bg-muted/50" />
          </div>
          <div className="space-y-2">
            <Label className="text-muted-foreground text-xs">Role</Label>
            <div className="flex items-center gap-2 h-10 px-3 rounded-md border border-input bg-muted/50 text-sm">
              <Shield className="w-4 h-4 text-primary" />
              {ROLE_LABELS[user.role]}
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-muted-foreground text-xs">Franchise</Label>
            <div className="flex items-center gap-2 h-10 px-3 rounded-md border border-input bg-muted/50 text-sm">
              <Building2 className="w-4 h-4 text-muted-foreground" />
              DRybros Central
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-muted-foreground text-xs">Joined</Label>
            <div className="flex items-center gap-2 h-10 px-3 rounded-md border border-input bg-muted/50 text-sm">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              January 15, 2023
            </div>
          </div>
        </div>
      </div>

      {/* Security */}
      <div className="glass-card rounded-xl p-6 space-y-4">
        <h3 className="text-lg font-semibold">Security</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Password</p>
            <p className="text-xs text-muted-foreground">Last changed 30 days ago</p>
          </div>
          <Button variant="outline" size="sm">Change Password</Button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
