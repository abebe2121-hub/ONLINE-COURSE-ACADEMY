
import {
  createContext,
  useCallback,
  useEffect,
  useState,
} from 'react';

import authService from '../services/authService';

// Create the authentication context.
export const AuthContext = createContext(null);

// Authentication provider.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore the logged-in user when the website reloads.
  useEffect(() => {
    const token = localStorage.getItem('oca-token');
    const savedUser = authService.getCurrentUser();

    if (token && savedUser) {
      setUser(savedUser);
    }

    setLoading(false);
  }, []);

  // Register a new student.
  const register = useCallback(async (userData) => {
    const response = await authService.register(userData);

    const loggedInUser = response.data.user;
    setUser(loggedInUser);

    return response;
  }, []);

  // Login an existing student.
  const login = useCallback(async (credentials) => {
    const response = await authService.login(credentials);

    const loggedInUser = response.data.user;
    setUser(loggedInUser);

    return response;
  }, []);

  // Logout the current student.
  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
  }, []);

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    register,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
