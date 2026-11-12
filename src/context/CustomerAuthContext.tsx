'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  CustomerUser,
  getStoredCustomerToken,
  customerGetProfile,
  customerLogin as apiCustomerLogin,
  customerRegister as apiCustomerRegister,
  customerLogout as apiCustomerLogout,
} from '@/lib/customerAuth';

interface CustomerAuthContextType {
  customer: CustomerUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: { email: string; password: string }) => Promise<{
    success: boolean;
    requires_verification?: boolean;
    email?: string;
    message?: string;
  }>;
  register: (payload: { name: string; email: string; company?: string; phone: string; password: string }) => Promise<{
    success: boolean;
    requires_verification?: boolean;
    mail_sent?: boolean;
    email?: string;
    message?: string;
  }>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const CustomerAuthContext = createContext<CustomerAuthContextType | undefined>(undefined);

export function CustomerAuthProvider({ children }: { children: React.ReactNode }) {
  const [customer, setCustomer] = useState<CustomerUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Restore session from localStorage on return visits
  const refreshProfile = useCallback(async () => {
    const storedToken = getStoredCustomerToken();
    if (!storedToken) {
      setCustomer(null);
      setToken(null);
      setIsLoading(false);
      return;
    }

    setToken(storedToken);
    try {
      const res = await customerGetProfile();
      if (res.success && res.user) {
        setCustomer(res.user);
      } else {
        setCustomer(null);
        setToken(null);
      }
    } catch {
      setCustomer(null);
      setToken(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  const login = async (credentials: { email: string; password: string }) => {
    setIsLoading(true);
    try {
      const res = await apiCustomerLogin(credentials);
      if (res.success && res.user && res.token) {
        setCustomer(res.user);
        setToken(res.token);
        return { success: true, message: res.message };
      }
      return {
        success: false,
        requires_verification: res.requires_verification,
        email: res.email,
        message: res.message || 'Login failed',
      };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (payload: {
    name: string;
    email: string;
    company?: string;
    phone: string;
    password: string;
  }) => {
    setIsLoading(true);
    try {
      const res = await apiCustomerRegister(payload);
      if (res.success && res.requires_verification) {
        return {
          success: true,
          requires_verification: true,
          mail_sent: res.mail_sent,
          email: res.email || payload.email,
          message: res.message,
        };
      }
      if (res.success && res.user && res.token) {
        setCustomer(res.user);
        setToken(res.token);
        return { success: true, message: res.message };
      }
      return { success: false, message: res.message || 'Registration failed' };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await apiCustomerLogout();
      setCustomer(null);
      setToken(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <CustomerAuthContext.Provider
      value={{
        customer,
        token,
        isAuthenticated: !!customer,
        isLoading,
        login,
        register,
        logout,
        refreshProfile,
      }}
    >
      {children}
    </CustomerAuthContext.Provider>
  );
}

export function useCustomerAuth() {
  const context = useContext(CustomerAuthContext);
  if (!context) {
    throw new Error('useCustomerAuth must be used within a CustomerAuthProvider');
  }
  return context;
}

export default CustomerAuthProvider;
