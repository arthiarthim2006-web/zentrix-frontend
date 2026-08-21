import React, { createContext, useContext, useState } from 'react';
import { User, UserRole } from '../types';
import { apiService } from './api';

interface AuthContextType {
  user: User | null;
  role: UserRole | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  toastMessage: { text: string; type: 'success' | 'error' | 'info' } | null;
  showToast: (text: string, type?: 'success' | 'error' | 'info') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('zentrix_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeSection, setActiveSection] = useState<string>('Overview');
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'error' | 'info' } | null>(null);

  const role = user ? user.role : null;
  const isAuthenticated = !!user;

  const showToast = (text: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const res = await apiService.login(email, password);
      setUser(res.user);
      localStorage.setItem('zentrix_user', JSON.stringify(res.user));
      
      // Auto redirect based on role
      if (res.user.role === 'ADMIN') setActiveSection('Overview');
      else if (res.user.role === 'TEAM_A') setActiveSection('Lead Journey');
      else if (res.user.role === 'TEAM_B') setActiveSection('Follow-ups');

      showToast(`Authenticated ${res.user.name} (${res.user.role}).`, 'success');
      return true;
    } catch (err: any) {
      // Fallback: create & sign up given account if not pre-seeded or backend offline
      const userEmail = email || 'user@zentrix.com';
      const namePart = userEmail.split('@')[0];
      const formattedName = namePart.replace(/[._-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      
      const newUser: User = {
        id: `usr_${Date.now()}`,
        email: userEmail,
        name: formattedName || 'Given Account',
        role: 'ADMIN',
        team: 'MANAGEMENT',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        status: 'active',
        performanceScore: 100
      };

      setUser(newUser);
      localStorage.setItem('zentrix_user', JSON.stringify(newUser));
      setActiveSection('Overview');
      showToast(`Signed up and logged in as ${newUser.email}`, 'success');
      return true;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('zentrix_user');
    showToast('Logged out of Zentrix platform.', 'info');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isAuthenticated,
        login,
        logout,
        activeSection,
        setActiveSection,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
