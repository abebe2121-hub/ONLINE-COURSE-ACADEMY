
import api from './api';

const TOKEN_KEY = 'oca-token';
const USER_KEY = 'oca-user';

// Register a new student.
const register = async (userData) => {
  const response = await api.post('/auth/register', userData);

  const { token, user } = response.data.data;

  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  }

  if (user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  return response.data;
};

// Login an existing student.
const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials);

  const { token, user } = response.data.data;

  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  }

  if (user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  return response.data;
};

// Logout the current user.
const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

// Get the currently stored user.
const getCurrentUser = () => {
  const user = localStorage.getItem(USER_KEY);

  return user ? JSON.parse(user) : null;
};

// Check whether a token exists.
const isAuthenticated = () => {
  return Boolean(localStorage.getItem(TOKEN_KEY));
};

const authService = {
  register,
  login,
  logout,
  getCurrentUser,
  isAuthenticated,
};

export default authService;
