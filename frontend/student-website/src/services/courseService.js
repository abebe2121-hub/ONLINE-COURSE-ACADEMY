
import api from './api';

// Get published courses for the public Courses page
const getAllCourses = async (params = {}) => {
  const response = await api.get('/courses', {
    params: {
      ...params,
      status: 'published',
    },
  });

  return response.data;
};

// Get course details
const getCourseById = async (courseId) => {
  const response = await api.get(`/courses/${courseId}`);
  return response.data;
};

// Enroll the logged-in student
const enrollInCourse = async (courseId) => {
  const response = await api.post(`/enrollments/${courseId}`);
  return response.data;
};

// Get only the logged-in student's enrolled courses
const getMyCourses = async () => {
  const response = await api.get('/enrollments/my-courses');
  return response.data;
};

const courseService = {
  getAllCourses,
  getCourseById,
  enrollInCourse,
  getMyCourses,
};

export default courseService;
