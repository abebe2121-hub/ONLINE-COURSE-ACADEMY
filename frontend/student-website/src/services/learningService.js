
import api from './api';

const getCourseContent = async (courseId) => {
  const response = await api.get(
    `/students/courses/${courseId}/content`
  );

  return response.data;
};

const getLesson = async (lessonId) => {
  const response = await api.get(
    `/students/lessons/${lessonId}`
  );

  return response.data;
};

const updateLessonProgress = async (lessonId, progressData) => {
  const response = await api.patch(
    `/students/lessons/${lessonId}/progress`,
    progressData
  );

  return response.data;
};

const learningService = {
  getCourseContent,
  getLesson,
  updateLessonProgress,
};

export default learningService;
