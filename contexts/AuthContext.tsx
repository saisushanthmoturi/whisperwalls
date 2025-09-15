"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiClient, User } from '../lib/api';
import { useLocation } from '@/hooks/useLocation';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (nickname?: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  location: { lat: number; lng: number } | null;
  locationLoading: boolean;
  locationError: string | null;
  requestLocation: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Use location hook for location management
  const { location, loading: locationLoading, error: locationError, requestLocation } = useLocation();

  useEffect(() => {
    // Check for existing user in localStorage
    const savedUser = localStorage.getItem('whisper_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        localStorage.removeItem('whisper_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (nickname?: string): Promise<boolean> => {
    try {
      setLoading(true);
      
      // Create user - backend doesn't need location for user creation
      const response = await apiClient.createUser(nickname);
      
      if (response.success) {
        const userWithLocation = {
          ...response.data,
          lastKnownLocation: location // Store location separately for reference
        };
        
        setUser(response.data);
        localStorage.setItem('whisper_user', JSON.stringify(userWithLocation));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('whisper_user');
  };

  const value = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user,
    location,
    locationLoading,
    locationError,
    requestLocation,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
