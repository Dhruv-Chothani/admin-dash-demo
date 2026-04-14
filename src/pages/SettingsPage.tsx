import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useNotifications } from '@/contexts/NotificationContext';
import { User, Lock, Palette, Check } from 'lucide-react';

export default function SettingsPage() {
  const { user, updateProfile, changePassword } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { addNotification } = useNotifications();

  const [profile, setProfile] = useState({ name: user?.name || '', email: user?.email || '' });
  const [passwords, setPasswords] = useState({ old: '', new: '', confirm: '' });
  const [passError, setPassError] = useState('');

  const handleProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(profile);
    addNotification('Profile updated successfully', 'success');
  };

  const handlePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPassError('');
    if (passwords.new !== passwords.confirm) { setPassError('Passwords do not match'); return; }
    if (passwords.new.length < 6) { setPassError('Password must be at least 6 characters'); return; }
    if (changePassword(passwords.old, passwords.new)) {
      addNotification('Password changed successfully', 'success');
      setPasswords({ old: '', new: '', confirm: '' });
    } else {
      setPassError('Current password is incorrect');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <h1 className="text-2xl font-bold">Settings</h1>

      {/* Profile */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center"><User className="w-5 h-5 text-primary" /></div>
          <h2 className="font-semibold text-card-foreground">Profile Information</h2>
        </div>
        <form onSubmit={handleProfile} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Name</label>
            <input value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Email</label>
            <input type="email" value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <button type="submit" className="px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">Save Changes</button>
        </form>
      </div>

      {/* Password */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center"><Lock className="w-5 h-5 text-warning" /></div>
          <h2 className="font-semibold text-card-foreground">Change Password</h2>
        </div>
        <form onSubmit={handlePassword} className="space-y-4">
          {passError && <div className="bg-destructive/10 text-destructive text-sm px-4 py-3 rounded-lg">{passError}</div>}
          <div>
            <label className="block text-sm font-medium mb-1.5">Current Password</label>
            <input type="password" value={passwords.old} onChange={e => setPasswords({ ...passwords, old: e.target.value })} required className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">New Password</label>
            <input type="password" value={passwords.new} onChange={e => setPasswords({ ...passwords, new: e.target.value })} required className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Confirm New Password</label>
            <input type="password" value={passwords.confirm} onChange={e => setPasswords({ ...passwords, confirm: e.target.value })} required className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <button type="submit" className="px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">Update Password</button>
        </form>
      </div>

      {/* Theme */}
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg bg-info/10 flex items-center justify-center"><Palette className="w-5 h-5 text-info" /></div>
          <h2 className="font-semibold text-card-foreground">Appearance</h2>
        </div>
        <div className="flex gap-4">
          <button onClick={() => theme !== 'light' && toggleTheme()} className={`flex-1 p-4 rounded-xl border-2 transition-all ${theme === 'light' ? 'border-primary bg-primary/5' : 'border-border hover:border-muted-foreground/30'}`}>
            <div className="w-full h-20 rounded-lg bg-background border border-border mb-3 flex items-center justify-center">
              <div className="w-8 h-2 rounded bg-foreground/20" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Light</span>
              {theme === 'light' && <Check className="w-4 h-4 text-primary" />}
            </div>
          </button>
          <button onClick={() => theme !== 'dark' && toggleTheme()} className={`flex-1 p-4 rounded-xl border-2 transition-all ${theme === 'dark' ? 'border-primary bg-primary/5' : 'border-border hover:border-muted-foreground/30'}`}>
            <div className="w-full h-20 rounded-lg bg-foreground border border-border mb-3 flex items-center justify-center">
              <div className="w-8 h-2 rounded bg-background/20" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Dark</span>
              {theme === 'dark' && <Check className="w-4 h-4 text-primary" />}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
