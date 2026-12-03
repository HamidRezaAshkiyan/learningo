import React, { createContext, useContext, useState } from 'react';

export interface AuthUser {
  id: string;
  name: string;
  phone: string;
  email: string;
  role: 'learner' | 'admin';
  plan: 'Annual Pass' | 'Monthly' | '7-Day Trial';
  level: 'A2' | 'B1' | 'B2';
}

const DEMO_LEARNER: AuthUser = {
  id: 'lrn-1',
  name: 'Ali Mohammadi',
  phone: '+98 912 345 6789',
  email: 'ali.mohammadi@example.com',
  role: 'learner',
  plan: 'Annual Pass',
  level: 'B1',
};

const DEMO_ADMIN: AuthUser = {
  id: 'adm-1',
  name: 'HamidReza Ashkiyan',
  phone: '+98 912 000 0001',
  email: 'admin@learningoapp.com',
  role: 'admin',
  plan: 'Annual Pass',
  level: 'B2',
};

const AUTH_KEY = 'learningo_auth_user_v1';

interface AuthContextValue {
  user: AuthUser | null;
  signInWithPhone: (phone: string) => void;
  signInWithGoogle: () => void;
  signInDemoAdmin: () => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      return raw ? (JSON.parse(raw) as AuthUser) : DEMO_LEARNER;
    } catch {
      return DEMO_LEARNER;
    }
  });

  const persist = (next: AuthUser | null) => {
    setUser(next);
    try {
      if (next) localStorage.setItem(AUTH_KEY, JSON.stringify(next));
      else localStorage.removeItem(AUTH_KEY);
    } catch {
      // ignore
    }
  };

  const signInWithPhone = (phone: string) => {
    persist({ ...DEMO_LEARNER, phone: phone.trim() || DEMO_LEARNER.phone });
  };

  const signInWithGoogle = () => {
    persist(DEMO_LEARNER);
  };

  const signInDemoAdmin = () => {
    persist(DEMO_ADMIN);
  };

  const signOut = () => {
    persist(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, signInWithPhone, signInWithGoogle, signInDemoAdmin, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
