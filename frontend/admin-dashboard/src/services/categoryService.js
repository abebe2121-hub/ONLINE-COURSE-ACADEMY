
import api from './api';

const getAllCategories = async (params = {}) => {
  const response = await api.get('/admin/categories', { params });
  return response.data;
};

const getCategoryById = async (id) => {
  const response = await api.get(`/admin/categories/${id}`);
  return response.data;
};

const createCategory = async (categoryData) => {
  const response = await api.post('/admin/categories', categoryData);
  return response.data;
};

const updateCategory = async (id, categoryData) => {
  const response = await api.put(`/admin/categories/${id}`, categoryData);
  return response.data;
};

const deleteCategory = async (id) => {
  const response = await api.delete(`/admin/categories/${id}`);
  return response.data;
};

const categoryService = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};

export default categoryService;
