
import api from './api';

const getDashboard = async () => {
  const response = await api.get('/students/dashboard');
  return response.data;
};

const getProfile = async () => {
  const response = await api.get('/students/profile');
  return response.data;
};

const updateProfile = async (profileData) => {
  const response = await api.put('/students/profile', profileData);
  return response.data;
};

const studentService = {
  getDashboard,
  getProfile,
  updateProfile,
};

export default studentService;
