import { createContext } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string; // فیلد جدید عکس پروفایل
}

export interface AuthContextType {
  user: User | null;
  login: (userData: User, token: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
  updateUser: (updatedData: Partial<User>) => void; // تابع جدید
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);