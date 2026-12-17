import api from './api';

const getAllModules = async (params = {}) => {
  const response = await api.get('/admin/modules', { params });
  return response.data;
};

const getModuleById = async (id) => {
  const response = await api.get(`/admin/modules/${id}`);
  return response.data;
};

const createModule = async (moduleData) => {
  const response = await api.post('/admin/modules', moduleData);
  return response.data;
};

const updateModule = async (id, moduleData) => {
  const response = await api.put(`/admin/modules/${id}`, moduleData);
  return response.data;
};

const deleteModule = async (id) => {
  const response = await api.delete(`/admin/modules/${id}`);
  return response.data;
};

const moduleService = {
  getAllModules,
  getModuleById,
  createModule,
  updateModule,
  deleteModule,
};

export default moduleService;