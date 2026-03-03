import { useState } from 'react';
import { Globe, UserPlus, ShieldCheck, Plus, Trash2, Edit, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { UserRole, ROLE_LABELS } from '@/types';
import { toast } from 'sonner';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'active' | 'inactive';
  createdAt: string;
}

const ALL_PERMISSIONS = [
  'Dashboard',
  'Franchises',
  'Drivers',
  'Staff',
  'Trips',
  'Trip Ratings',
  'Settlement',
  'Attendance',
  'Leave',
  'Payroll',
  'Profile',
  'Settings',
  'Global Settings',
];

const mockAdmins: AdminUser[] = [
  { id: '1', name: 'Arjun Mehta', email: 'arjun@drybros.com', role: 'super_admin', status: 'active', createdAt: '2024-01-10' },
  { id: '2', name: 'Priya Sharma', email: 'priya@drybros.com', role: 'admin', status: 'active', createdAt: '2024-03-15' },
  { id: '3', name: 'Rahul Gupta', email: 'rahul@drybros.com', role: 'manager', status: 'active', createdAt: '2024-06-20' },
  { id: '4', name: 'Anita Desai', email: 'anita@drybros.com', role: 'staff', status: 'inactive', createdAt: '2024-09-01' },
];

const defaultRolePermissions: Record<UserRole, string[]> = {
  super_admin: [...ALL_PERMISSIONS],
  admin: ['Dashboard', 'Franchises', 'Drivers', 'Staff', 'Trips', 'Trip Ratings', 'Settlement', 'Attendance', 'Leave', 'Payroll', 'Profile', 'Settings'],
  manager: ['Dashboard', 'Drivers', 'Staff', 'Trips', 'Trip Ratings', 'Settlement', 'Attendance', 'Leave', 'Payroll', 'Profile'],
  staff: ['Dashboard', 'Drivers', 'Trips', 'Attendance', 'Leave', 'Profile'],
};

const ROLE_DESCRIPTIONS: Record<UserRole, string> = {
  super_admin: 'Full system access with all permissions',
  admin: 'Administrative access with most permissions',
  manager: 'Operational management access',
  staff: 'Basic operational access',
};

const GlobalSettingsPage = () => {
  const [admins, setAdmins] = useState<AdminUser[]>(mockAdmins);
  const [createOpen, setCreateOpen] = useState(false);
  const [newAdmin, setNewAdmin] = useState({ name: '', email: '', role: 'admin' as UserRole });
  const [rolePermissions, setRolePermissions] = useState<Record<UserRole, string[]>>(defaultRolePermissions);
  const [editingRole, setEditingRole] = useState<UserRole | null>(null);

  const handleCreateAdmin = () => {
    if (!newAdmin.name || !newAdmin.email) {
      toast.error('Please fill in all fields');
      return;
    }
    const admin: AdminUser = {
      id: String(admins.length + 1),
      name: newAdmin.name,
      email: newAdmin.email,
      role: newAdmin.role,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
    };
    setAdmins([...admins, admin]);
    setNewAdmin({ name: '', email: '', role: 'admin' });
    setCreateOpen(false);
    toast.success(`Admin "${admin.name}" created successfully`);
  };

  const handleDeleteAdmin = (id: string) => {
    setAdmins(admins.filter((a) => a.id !== id));
    toast.success('Admin removed');
  };

  const handleToggleStatus = (id: string) => {
    setAdmins(admins.map((a) => a.id === id ? { ...a, status: a.status === 'active' ? 'inactive' : 'active' } : a));
    toast.success('Status updated');
  };

  const togglePermission = (role: UserRole, permission: string) => {
    if (role === 'super_admin') return; // Super admin always has all permissions
    setRolePermissions((prev) => {
      const current = prev[role];
      const updated = current.includes(permission)
        ? current.filter((p) => p !== permission)
        : [...current, permission];
      return { ...prev, [role]: updated };
    });
  };

  const handleSavePermissions = (role: UserRole) => {
    setEditingRole(null);
    toast.success(`Permissions for ${ROLE_LABELS[role]} updated successfully`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold flex items-center gap-2">
          <Globe className="w-5 h-5 text-primary" />
          Global Settings
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Manage admins, roles & system-wide configuration</p>
      </div>

      <Tabs defaultValue="admins" className="space-y-4">
        <TabsList className="bg-secondary/50">
          <TabsTrigger value="admins" className="gap-2">
            <UserPlus className="w-4 h-4" />
            Admin Management
          </TabsTrigger>
          <TabsTrigger value="roles" className="gap-2">
            <ShieldCheck className="w-4 h-4" />
            Role Management
          </TabsTrigger>
          <TabsTrigger value="system" className="gap-2">
            <Globe className="w-4 h-4" />
            System Config
          </TabsTrigger>
        </TabsList>

        {/* Admin Management Tab */}
        <TabsContent value="admins" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Admin Users</h2>
            <Dialog open={createOpen} onOpenChange={setCreateOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="gap-2">
                  <Plus className="w-4 h-4" />
                  Create Admin
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Admin</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-2">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input
                      placeholder="Enter full name"
                      value={newAdmin.name}
                      onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Email Address</Label>
                    <Input
                      type="email"
                      placeholder="admin@drybros.com"
                      value={newAdmin.email}
                      onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Role</Label>
                    <Select value={newAdmin.role} onValueChange={(v) => setNewAdmin({ ...newAdmin, role: v as UserRole })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="super_admin">Super Admin</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="manager">Manager</SelectItem>
                        <SelectItem value="staff">Staff</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={handleCreateAdmin} className="w-full">Create Admin</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="glass-card rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Name</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Email</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Role</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Status</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">Created</th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((admin) => (
                  <tr key={admin.id} className="data-table-row">
                    <td className="px-4 py-3 font-medium">{admin.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{admin.email}</td>
                    <td className="px-4 py-3">
                      <Badge variant="outline" className="text-xs">
                        {ROLE_LABELS[admin.role]}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={admin.status === 'active' ? 'default' : 'secondary'} className="text-xs">
                        {admin.status === 'active' ? 'Active' : 'Inactive'}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{admin.createdAt}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleToggleStatus(admin.id)}>
                          <Edit className="w-3.5 h-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => handleDeleteAdmin(admin.id)}>
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* Role Management Tab */}
        <TabsContent value="roles" className="space-y-4">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Role Permissions</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {(['super_admin', 'admin', 'manager', 'staff'] as UserRole[]).map((role) => {
              const isEditing = editingRole === role;
              const permissions = rolePermissions[role];
              return (
                <div key={role} className="glass-card rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-primary" />
                      <h3 className="font-semibold">{ROLE_LABELS[role]}</h3>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Badge variant="outline" className="text-xs font-mono">{role}</Badge>
                      {role !== 'super_admin' && (
                        isEditing ? (
                          <Button size="sm" variant="default" className="h-7 text-xs gap-1" onClick={() => handleSavePermissions(role)}>
                            <Save className="w-3 h-3" /> Save
                          </Button>
                        ) : (
                          <Button size="sm" variant="outline" className="h-7 text-xs gap-1" onClick={() => setEditingRole(role)}>
                            <Edit className="w-3 h-3" /> Edit
                          </Button>
                        )
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{ROLE_DESCRIPTIONS[role]}</p>

                  {isEditing ? (
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      {ALL_PERMISSIONS.map((perm) => (
                        <label
                          key={perm}
                          className="flex items-center gap-2 text-sm cursor-pointer hover:bg-secondary/50 rounded px-2 py-1.5 transition-colors"
                        >
                          <Checkbox
                            checked={permissions.includes(perm)}
                            onCheckedChange={() => togglePermission(role, perm)}
                          />
                          <span>{perm}</span>
                        </label>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {permissions.map((perm) => (
                        <Badge key={perm} variant="secondary" className="text-xs">
                          {perm}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* System Config Tab */}
        <TabsContent value="system" className="space-y-4">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">System Configuration</h2>
          <div className="glass-card rounded-xl p-6 space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Company Name</Label>
                <Input defaultValue="DRybros" />
              </div>
              <div className="space-y-2">
                <Label>Support Email</Label>
                <Input defaultValue="support@drybros.com" />
              </div>
              <div className="space-y-2">
                <Label>Default Currency</Label>
                <Select defaultValue="INR">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INR">₹ INR</SelectItem>
                    <SelectItem value="USD">$ USD</SelectItem>
                    <SelectItem value="EUR">€ EUR</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Timezone</Label>
                <Select defaultValue="IST">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="IST">Asia/Kolkata (IST)</SelectItem>
                    <SelectItem value="UTC">UTC</SelectItem>
                    <SelectItem value="EST">America/New_York (EST)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button className="mt-2">Save Changes</Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default GlobalSettingsPage;
