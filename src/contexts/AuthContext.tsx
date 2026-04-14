import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  changePassword: (oldPass: string, newPass: string) => boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

const DEFAULT_ADMIN = { email: 'admin@admin.com', password: 'admin123' };

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('admin_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem('admin_user', JSON.stringify(user));
    else localStorage.removeItem('admin_user');
  }, [user]);

  const login = (email: string, password: string) => {
    const stored = localStorage.getItem('admin_credentials');
    const creds = stored ? JSON.parse(stored) : DEFAULT_ADMIN;
    if (email === creds.email && password === creds.password) {
      setUser({ id: '1', name: 'Admin', email, role: 'Admin' });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  const updateProfile = (data: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...data } : null);
  };

  const changePassword = (oldPass: string, newPass: string) => {
    const stored = localStorage.getItem('admin_credentials');
    const creds = stored ? JSON.parse(stored) : DEFAULT_ADMIN;
    if (oldPass === creds.password) {
      localStorage.setItem('admin_credentials', JSON.stringify({ ...creds, password: newPass }));
      return true;
    }
    return false;
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile, changePassword, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};
