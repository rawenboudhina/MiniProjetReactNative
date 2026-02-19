import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { client } from '../api/client';
import { router } from 'expo-router';

interface AuthContextType {
    user: User | null;
    login: (email: string) => Promise<void>;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const login = async (email: string) => {
        setIsLoading(true);
        try {
            const response = await client.get<User[]>(`/users?email=${email}`);
            if (response.data.length > 0) {
                setUser(response.data[0]);
                router.replace('/(tabs)');
            } else {
                alert('Utilisateur non trouvé');
            }
        } catch (error) {
            console.error(error);
            alert('Erreur de connexion');
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        router.replace('/login');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoading }}>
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
