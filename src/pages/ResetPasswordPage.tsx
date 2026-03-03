import { Car, KeyRound, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/sonner';

interface ResetPasswordPageProps {
  onBackToLogin: () => void;
}

const ResetPasswordPage = ({ onBackToLogin }: ResetPasswordPageProps) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || !confirmPassword) {
      toast('Please fill in all fields');
      return;
    }
    if (password.length < 6) {
      toast('Password must be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      toast('Passwords do not match');
      return;
    }
    setSubmitted(true);
    toast('Password has been reset successfully');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-primary/3 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-md px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-5">
            <Car className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">
            <span className="text-gradient">DRybros</span>
          </h1>
          <p className="text-muted-foreground mt-2 text-sm">Set a new password</p>
        </div>

        <div className="glass-card rounded-xl p-8 space-y-6">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <p className="text-sm text-muted-foreground">
                Enter your new password below.
              </p>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-muted-foreground">
                  New Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-secondary/50 border-border/50 h-11 focus:ring-primary/30"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-sm font-medium text-muted-foreground">
                  Confirm Password
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="bg-secondary/50 border-border/50 h-11 focus:ring-primary/30"
                />
              </div>

              <Button type="submit" className="w-full h-11 font-semibold text-sm gap-2">
                <KeyRound className="w-4 h-4" />
                Reset Password
              </Button>
            </form>
          ) : (
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-success/10">
                <CheckCircle className="w-6 h-6 text-success" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">Password Reset!</h2>
              <p className="text-sm text-muted-foreground">
                Your password has been updated successfully. You can now sign in with your new password.
              </p>
              <Button
                className="gap-2 font-semibold text-sm"
                onClick={onBackToLogin}
              >
                Go to Sign In
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
