import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Check whether the user is already logged in
  const checkAuth = async () => {
    try {
      const response = await api.get('/auth/me');

      setUser(response.data.user);
      return response.data.user;

    } catch (error) {
      setUser(null);
      return null;

    } finally {
      setAuthLoading(false);
    }
  };

  // Check authentication when the application loads
  useEffect(() => {
    checkAuth();
  }, []);

  // Logout
  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        authLoading,
        checkAuth,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to access authentication context
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
};