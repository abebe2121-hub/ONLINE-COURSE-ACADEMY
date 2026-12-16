
const { User, Enrollment, Course, LessonProgress } = require('../models');

const getStudentProfile = async (userId) => {
  const student = await User.findOne({
    where: {
      id: userId,
      role: 'student',
    },
    attributes: [
      'id',
      'fullName',
      'email',
      'role',
      'profileImage',
      'createdAt',
    ],
  });

  if (!student) {
    const error = new Error('Student profile not found.');
    error.statusCode = 404;
    throw error;
  }

  return student;
};

const updateStudentProfile = async (userId, data) => {
  const student = await User.findOne({
    where: {
      id: userId,
      role: 'student',
    },
  });

  if (!student) {
    const error = new Error('Student profile not found.');
    error.statusCode = 404;
    throw error;
  }

  const allowedFields = ['fullName', 'profileImage'];

  allowedFields.forEach((field) => {
    if (data[field] !== undefined) {
      student[field] = data[field];
    }
  });

  await student.save();

  return {
    id: student.id,
    fullName: student.fullName,
    email: student.email,
    role: student.role,
    profileImage: student.profileImage,
  };
};

const getStudentDashboard = async (userId) => {
  const enrollments = await Enrollment.findAll({
    where: { userId },
    include: [
      {
        model: Course,
        attributes: [
          'id',
          'title',
          'thumbnail',
          'shortDescription',
          'level',
        ],
      },
    ],
    order: [['createdAt', 'DESC']],
  });

  const completedLessons = await LessonProgress.count({
    where: {
      userId,
      isCompleted: true,
    },
  });

  return {
    totalEnrolledCourses: enrollments.length,
    completedLessons,
    enrollments,
  };
};

module.exports = {
  getStudentProfile,
  updateStudentProfile,
  getStudentDashboard,
};
