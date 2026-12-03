'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { User, UserRole } from '@/types';
import { apiFetch, getToken, setToken } from '@/lib/api';
import { authClient } from '@/lib/authClient';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (payload: {
    name: string;
    email: string;
    photo: string;
    password: string;
    role?: UserRole;
  }) => Promise<User>;
  googleLogin: (redirectTo?: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/**
 * Maps a Better Auth session user into the client User interface.
 */
function mapBetterAuthUser(ba: any): User {
  return {
    _id: ba.id,
    name: ba.name || 'User',
    email: ba.email,
    photo: ba.photo || ba.image || '',
    role: (ba.role as UserRole) || 'Customer',
    phone: ba.phone || '',
    address: ba.address || '',
    provider: ba.provider || 'credentials',
    createdAt: ba.createdAt ? String(ba.createdAt) : new Date().toISOString(),
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const { data: baSession, isPending: baLoading } = authClient.useSession();

  const refreshUser = useCallback(async () => {
    const token = getToken();
    try {
      if (token) {
        const res = await apiFetch<{ success: boolean; user: User }>('/auth/me');
        setUser(res.user);
        return;
      }
      const sessionRes = await authClient.getSession();
      if (sessionRes?.data?.user) {
        setUser(mapBetterAuthUser(sessionRes.data.user));
      } else {
        setUser(null);
      }
    } catch {
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (baLoading) return;

    if (baSession?.user) {
      setUser(mapBetterAuthUser(baSession.user));
      setLoading(false);
    } else {
      refreshUser();
    }
  }, [baSession, baLoading, refreshUser]);

  const login = async (email: string, password: string): Promise<User> => {
    // Sign in via Better Auth (sets httpOnly session cookie)
    const { data, error } = await authClient.signIn.email({
      email,
      password,
    });

    if (error || !data?.user) {
      // Fallback to legacy JWT login if user was seeded/created with bcryptjs
      const res = await apiFetch<{ success: boolean; token: string; user: User }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      setToken(res.token);
      setUser(res.user);
      return res.user;
    }

    const mapped = mapBetterAuthUser(data.user);
    setUser(mapped);
    return mapped;
  };

  const register = async (payload: {
    name: string;
    email: string;
    photo: string;
    password: string;
    role?: UserRole;
  }): Promise<User> => {
    const safeRole: UserRole = payload.role === 'Owner' ? 'Owner' : 'Customer';

    const { data, error } = await authClient.signUp.email({
      name: payload.name,
      email: payload.email,
      password: payload.password,
      image: payload.photo || undefined,
      role: safeRole,
      photo: payload.photo || '',
    } as any);

    if (error || !data?.user) {
      throw new Error(error?.message || 'Registration failed');
    }

    const mapped = mapBetterAuthUser(data.user);
    setUser(mapped);
    return mapped;
  };

  const googleLogin = async (redirectTo = '/'): Promise<void> => {
    const callbackURL =
      typeof window !== 'undefined'
        ? `${window.location.origin}${redirectTo}`
        : redirectTo;

    const { error } = await authClient.signIn.social({
      provider: 'google',
      callbackURL,
    });

    if (error) {
      throw new Error(error.message || 'Google login failed');
    }
  };

  const logout = async () => {
    try {
      await authClient.signOut();
    } catch {
      // non-fatal
    }
    try {
      await apiFetch('/auth/logout', { method: 'POST' });
    } catch {
      // non-fatal
    } finally {
      setToken(null);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, googleLogin, logout, refreshUser, setUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
