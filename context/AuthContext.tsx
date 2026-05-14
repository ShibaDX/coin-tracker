import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter, useSegments } from 'expo-router';

// 1. Definição do tipo de dados do nosso contexto
interface AuthContextData {
  isAuthenticated: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const segments = useSegments();
  const router = useRouter();

  // Chave para salvar no dispositivo
  const STORAGE_KEY = '@CoinTracker:session';

  // 2. Verifica se existe uma sessão salva ao abrir o app (Fase 1.2)
  useEffect(() => {
    const loadStorageData = async () => {
      try {
        const authData = await AsyncStorage.getItem(STORAGE_KEY);
        if (authData === 'true') {
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error("Erro ao carregar sessão:", error);
      } finally {
        setLoading(false);
      }
    };

    loadStorageData();
  }, []);

  // 3. Monitora mudanças de rota para proteger áreas internas (Fase 1.3)
  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === '(tabs)';

    if (!isAuthenticated && inAuthGroup) {
      // Redireciona para login se tentar acessar área interna deslogado
      router.replace('/login');
    } else if (isAuthenticated && segments[0] === 'login') {
      // Redireciona para home se já estiver logado e tentar ver o login
      router.replace('/(tabs)/home');
    }
  }, [isAuthenticated, segments, loading]);

  // 4. Função de Login
  const login = async () => {
    await AsyncStorage.setItem(STORAGE_KEY, 'true');
    setIsAuthenticated(true);
  };

  // 5. Função de Logout (Fase 5.1 - Bônus)
  const logout = async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setIsAuthenticated(false);
    router.replace('/login');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook personalizado para facilitar o uso
export const useAuth = () => useContext(AuthContext);