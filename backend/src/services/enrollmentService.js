
const { User, Course, Enrollment } = require('../models');

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// Enroll a student in a published course
const enrollInCourse = async (userId, courseId) => {
  const student = await User.findOne({
    where: {
      id: userId,
      role: 'student',
      isActive: true,
    },
  });

  if (!student) {
    throw createError('Active student account not found.', 403);
  }

  const course = await Course.findOne({
    where: {
      id: courseId,
      status: 'published',
    },
  });

  if (!course) {
    throw createError('Published course not found.', 404);
  }

  const existingEnrollment = await Enrollment.findOne({
    where: {
      userId,
      courseId: course.id,
    },
  });

  if (existingEnrollment) {
    throw createError('You are already enrolled in this course.', 409);
  }

  try {
    const enrollment = await Enrollment.create({
      userId,
      courseId: course.id,
      status: 'active',
      enrolledAt: new Date(),
      progress: 0,
    });

    return enrollment;
  } catch (error) {
    // Handles a duplicate request reaching the database at the same time.
    if (error.name === 'SequelizeUniqueConstraintError') {
      throw createError('You are already enrolled in this course.', 409);
    }

    throw error;
  }
};

// Get all courses enrolled by the logged-in student
const getMyCourses = async (userId) => {
  const student = await User.findOne({
    where: {
      id: userId,
      role: 'student',
      isActive: true,
    },
    attributes: ['id'],
  });

  if (!student) {
    throw createError('Active student account not found.', 403);
  }

  return Enrollment.findAll({
    where: { userId },
    include: [
      {
        model: Course,
        as: 'course',
        attributes: [
          'id',
          'title',
          'slug',
          'shortDescription',
          'thumbnail',
          'price',
          'level',
          'durationHours',
          'status',
        ],
      },
    ],
    order: [['createdAt', 'DESC']],
  });
};

module.exports = {
  enrollInCourse,
  getMyCourses,
};
