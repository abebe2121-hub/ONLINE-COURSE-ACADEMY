
import api from './api';

const getAllLessons = async (moduleId = '') => {
  const params = moduleId ? { moduleId } : {};
  const response = await api.get('/admin/lessons', { params });
  return response.data;
};

const getLessonById = async (id) => {
  const response = await api.get(`/admin/lessons/${id}`);
  return response.data;
};

const createLesson = async (lessonData) => {
  const response = await api.post('/admin/lessons', lessonData);
  return response.data;
};

const updateLesson = async (id, lessonData) => {
  const response = await api.put(
    `/admin/lessons/${id}`,
    lessonData
  );
  return response.data;
};

const deleteLesson = async (id) => {
  const response = await api.delete(`/admin/lessons/${id}`);
  return response.data;
};

const uploadLessonVideo = async (id, formData) => {
  const response = await api.post(
    `/admin/lessons/${id}/video`,
    formData,
    {
      timeout: 300000,
    }
  );

  return response.data;
};
const uploadLessonVideoFromUrl = async (id, videoUrl) => {
  const response = await api.post(
    `/admin/lessons/${id}/video-from-url`,
    { videoUrl }
  );

  return response.data;
};

const lessonService = {
  getAllLessons,
  getLessonById,
  createLesson,
  updateLesson,
  deleteLesson,
  uploadLessonVideo,
  uploadLessonVideoFromUrl,
};

export default lessonService;
