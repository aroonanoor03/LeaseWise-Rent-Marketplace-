import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authService } from '@/services/authService';

interface AuthContextType {
    isAuthenticated: boolean;
    user: string | null;
    role: 'ADMIN' | 'USER' | null;
    login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
    logout: () => void;
    refreshAuth: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(authService.isAuthenticated());
    const [user, setUser] = useState(authService.getCurrentUser());
    const [role, setRole] = useState(authService.getUserRole());

    const refreshAuth = () => {
        setIsAuthenticated(authService.isAuthenticated());
        setUser(authService.getCurrentUser());
        setRole(authService.getUserRole());
    };

    const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
        const result = await authService.login(email, password);
        if (result.success) {
            refreshAuth();
        }
        return result;
    };

    const logout = () => {
        authService.logout();
        refreshAuth();
    };

    // Listen for storage events (useful for multi-tab sync)
    useEffect(() => {
        const handleStorageChange = () => {
            refreshAuth();
        };

        window.addEventListener('storage', handleStorageChange);

        // Also listen for custom auth events
        window.addEventListener('auth-change', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
            window.removeEventListener('auth-change', handleStorageChange);
        };
    }, []);

    return (
        <AuthContext.Provider value={{ isAuthenticated, user, role, login, logout, refreshAuth }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
