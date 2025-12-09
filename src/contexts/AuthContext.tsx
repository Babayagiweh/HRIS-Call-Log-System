import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '@/lib/supabase';

export type UserRole = 'Admin' | 'Support Officer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  department: string | null;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  canEditLog: (assignedOfficer: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored session on mount
    const storedUser = localStorage.getItem('hris_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem('hris_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      // For demo purposes, we'll use a simple password check
      // In production, you'd use proper authentication (Supabase Auth, etc.)
      const validPassword = 'uhas2024'; // Demo password for all users
      
      if (password !== validPassword) {
        setIsLoading(false);
        return { success: false, error: 'Invalid password' };
      }

      // Fetch user from database
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', email.toLowerCase())
        .single();

      if (error || !data) {
        setIsLoading(false);
        return { success: false, error: 'User not found. Please check your email.' };
      }

      const userData: User = {
        id: data.id,
        email: data.email,
        name: data.name,
        role: data.role as UserRole,
        department: data.department
      };

      setUser(userData);
      localStorage.setItem('hris_user', JSON.stringify(userData));
      setIsLoading(false);
      return { success: true };
    } catch (error) {
      setIsLoading(false);
      return { success: false, error: 'An error occurred during login' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hris_user');
  };

  const canEditLog = (assignedOfficer: string): boolean => {
    if (!user) return false;
    
    // Admins can edit all logs
    if (user.role === 'Admin') return true;
    
    // Support Officers can only edit their assigned logs
    return user.name === assignedOfficer;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        canEditLog
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
