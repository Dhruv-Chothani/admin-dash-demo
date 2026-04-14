import React, { useState } from 'react';
import { Outlet, Navigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useNotifications } from '@/contexts/NotificationContext';
import {
  LayoutDashboard, Users, Package, ShoppingCart, FolderTree,
  BarChart3, Settings, LogOut, Menu, X, Bell, Search,
  Sun, Moon, ChevronDown, Check
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Users', path: '/users', icon: Users },
  { label: 'Products', path: '/products', icon: Package },
  { label: 'Orders', path: '/orders', icon: ShoppingCart },
  { label: 'Categories', path: '/categories', icon: FolderTree },
  { label: 'Reports', path: '/reports', icon: BarChart3 },
  { label: 'Settings', path: '/settings', icon: Settings },
];

export default function DashboardLayout() {
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { notifications, unreadCount, markAsRead, clearAll } = useNotifications();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-md lg:hidden animate-fade-in" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 flex flex-col glass text-sidebar-foreground
        transition-all duration-300 ease-in-out animate-slide-in-right
        ${sidebarOpen ? 'w-64' : 'w-16'}
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex items-center h-16 px-4 border-b border-sidebar-border/50">
          {sidebarOpen && (
            <span className="text-lg font-bold gradient-text">AdminPanel</span>
          )}
          <button
            className="ml-auto p-2 rounded-lg hover:bg-sidebar-accent/50 text-sidebar-foreground transition-all duration-200 hover:scale-105 hidden lg:block"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
          <button className="ml-auto p-2 rounded-lg hover:bg-sidebar-accent/50 lg:hidden transition-all duration-200 hover:scale-105" onClick={() => setMobileOpen(false)}>
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 py-4 space-y-1 px-2 overflow-y-auto">
          {navItems.map(item => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 relative overflow-hidden
                  ${active
                    ? 'gradient-primary text-sidebar-primary-foreground premium-shadow hover-lift'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground hover:translate-x-1'
                  }
                `}
              >
                {active && (
                  <div className="absolute inset-0 bg-gradient-to-r from-sidebar-primary/20 to-transparent animate-glow" />
                )}
                <item.icon className={`w-5 h-5 shrink-0 transition-transform duration-200 ${active ? 'scale-110' : 'hover:scale-105'}`} />
                {sidebarOpen && <span className="relative z-10">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-sidebar-border/50">
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm text-sidebar-foreground hover:bg-destructive/10 hover:text-destructive transition-all duration-200 hover:scale-105 group"
          >
            <LogOut className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top navbar */}
        <header className="h-16 flex items-center gap-4 px-4 md:px-6 border-b border-border/50 glass premium-shadow shrink-0">
          <button className="lg:hidden p-2 rounded-xl hover:bg-muted/50 transition-all duration-200 hover:scale-105" onClick={() => setMobileOpen(true)}>
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden sm:flex items-center flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground transition-colors" />
              <input
                type="text"
                placeholder="Search..."
                value={globalSearch}
                onChange={e => setGlobalSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border/50 bg-background/50 backdrop-blur-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200 hover:bg-background/80"
              />
            </div>
          </div>

          {/* Mobile search */}
          <div className="sm:hidden flex-1 max-w-sm">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground transition-colors" />
              <input
                type="text"
                placeholder="Search..."
                value={globalSearch}
                onChange={e => setGlobalSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-lg border border-border/50 bg-background/50 backdrop-blur-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200"
              />
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <button onClick={toggleTheme} className="p-2 rounded-xl hover:bg-muted/50 transition-all duration-200 hover:scale-105 hover-lift">
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }} className="relative p-2 rounded-xl hover:bg-muted/50 transition-all duration-200 hover:scale-105 hover-lift">
                <Bell className="w-5 h-5 transition-transform duration-200 hover:rotate-12" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 gradient-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center animate-pulse">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-12 w-80 sm:w-96 glass premium-shadow rounded-xl z-50 animate-scale-in overflow-hidden max-h-96">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
                    <span className="font-semibold text-sm gradient-text">Notifications</span>
                    <button onClick={clearAll} className="text-xs text-primary hover:underline transition-colors">Clear all</button>
                  </div>
                  <div className="max-h-64 sm:max-h-72 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <p className="text-center text-muted-foreground text-sm py-8">No notifications</p>
                    ) : notifications.slice(0, 10).map(n => (
                      <button key={n.id} onClick={() => markAsRead(n.id)} className={`w-full text-left px-4 py-3 hover:bg-muted/50 transition-all duration-200 text-sm border-b border-border/30 last:border-0 ${!n.read ? 'bg-accent/20' : ''}`}>
                        <div className="flex items-start gap-2">
                          {!n.read && <span className="w-2 h-2 rounded-full gradient-primary mt-1.5 shrink-0 animate-pulse" />}
                          <div className={!n.read ? '' : 'pl-4'}>
                            <p className="text-card-foreground text-sm">{n.message}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{n.time}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile */}
            <div className="relative">
              <button onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }} className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-muted/50 transition-all duration-200 hover:scale-105 hover-lift">
                <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-sm font-semibold shadow-md">
                  {user?.name?.charAt(0) || 'A'}
                </div>
                <span className="hidden md:block text-sm font-medium">{user?.name}</span>
                <ChevronDown className="w-4 h-4 hidden md:block transition-transform duration-200" />
              </button>
              {profileOpen && (
                <div className="absolute right-0 top-12 w-48 glass premium-shadow rounded-xl z-50 animate-scale-in overflow-hidden">
                  <Link to="/settings" onClick={() => setProfileOpen(false)} className="block px-4 py-2.5 text-sm hover:bg-muted/50 transition-all duration-200">Settings</Link>
                  <button onClick={logout} className="w-full text-left px-4 py-2.5 text-sm hover:bg-destructive/10 hover:text-destructive transition-all duration-200">Logout</button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gradient-to-br from-background via-background to-muted/20">
          <Outlet context={{ globalSearch }} />
        </main>
      </div>

      {/* Click-away for dropdowns */}
      {(notifOpen || profileOpen) && (
        <div className="fixed inset-0 z-40" onClick={() => { setNotifOpen(false); setProfileOpen(false); }} />
      )}
    </div>
  );
}
