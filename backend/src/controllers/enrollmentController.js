
const enrollmentService = require('../services/enrollmentService');

const enrollInCourse = async (req, res, next) => {
  try {
    const enrollment = await enrollmentService.enrollInCourse(
      req.user.id,
      req.params.courseId
    );

    res.status(201).json({
      success: true,
      message: 'Successfully enrolled in the course.',
      data: { enrollment },
    });
  } catch (error) {
    next(error);
  }
};

const getMyCourses = async (req, res, next) => {
  try {
    const enrollments = await enrollmentService.getMyCourses(req.user.id);

    res.status(200).json({
      success: true,
      message: 'Your enrolled courses retrieved successfully.',
      data: {
        totalEnrollments: enrollments.length,
        enrollments,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  enrollInCourse,
  getMyCourses,
};
