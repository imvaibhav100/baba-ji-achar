import React, { createContext, useContext, useEffect, useState } from 'react';
import { apiClient, AUTH_TOKEN_KEY } from '../api/client';
import type { User } from '../types';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  loginWithPassword: (identifier: string, password: string) => Promise<User>;
  register: (payload: { name: string; email?: string; phone?: string; password: string }) => Promise<User>;
  sendOtp: (phone: string) => Promise<{ success: boolean; debug_otp?: string }>;
  verifyOtp: (phone: string, otp: string, name?: string) => Promise<User>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = async () => {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const { data } = await apiClient.get<User>('/auth/me/');
      setUser(data);
    } catch {
      localStorage.removeItem(AUTH_TOKEN_KEY);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const loginWithPassword = async (identifier: string, password: string) => {
    const { data } = await apiClient.post<{ token: string; user: User }>('/auth/login/', {
      identifier,
      password,
    });
    localStorage.setItem(AUTH_TOKEN_KEY, data.token);
    setUser(data.user);
    return data.user;
  };

  const register = async (payload: { name: string; email?: string; phone?: string; password: string }) => {
    const { data } = await apiClient.post<{ token: string; user: User }>('/auth/register/', payload);
    localStorage.setItem(AUTH_TOKEN_KEY, data.token);
    setUser(data.user);
    return data.user;
  };

  const sendOtp = async (phone: string) => {
    const { data } = await apiClient.post('/auth/otp/send/', { phone });
    return data;
  };

  const verifyOtp = async (phone: string, otp: string, name?: string) => {
    const { data } = await apiClient.post<{ token: string; user: User }>('/auth/otp/verify/', {
      phone,
      otp,
      name,
    });
    localStorage.setItem(AUTH_TOKEN_KEY, data.token);
    setUser(data.user);
    return data.user;
  };

  const logout = async () => {
    try {
      await apiClient.post('/auth/logout/');
    } catch {
      // ignore
    }
    localStorage.removeItem(AUTH_TOKEN_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, loginWithPassword, register, sendOtp, verifyOtp, logout, refreshUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
