
import {
  createContext,
  useCallback,
  useEffect,
  useState,
} from 'react';

import api from '../services/api';

export const AdminAuthContext = createContext(null);

export const AdminAuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(() => {
    try {
      const savedAdmin = localStorage.getItem('oca-admin-user');
      return savedAdmin ? JSON.parse(savedAdmin) : null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);

  const login = useCallback(async (email, password) => {
    setLoading(true);

    try {
      const response = await api.post('/auth/login', {
        email,
        password,
      });

      const result = response.data?.data;
      const token = result?.token;
      const user = result?.user;

      if (!token || !user) {
        throw new Error('Invalid login response from server.');
      }

      if (user.role !== 'admin') {
        throw new Error('Access denied. Admin account required.');
      }

      localStorage.setItem('oca-admin-token', token);
      localStorage.setItem('oca-admin-user', JSON.stringify(user));

      setAdmin(user);

      return user;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('oca-admin-token');
    localStorage.removeItem('oca-admin-user');
    setAdmin(null);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('oca-admin-token');

    if (!token) {
      setAdmin(null);
    }
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        loading,
        isAuthenticated: Boolean(admin),
        login,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};
