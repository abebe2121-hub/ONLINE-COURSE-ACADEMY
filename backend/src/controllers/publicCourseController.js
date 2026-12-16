
const publicCourseService = require('../services/publicCourseService');

const getAllCourses = async (req, res, next) => {
  try {
    const result = await publicCourseService.getAllPublishedCourses({
      page: req.query.page,
      limit: req.query.limit,
      search: req.query.search || '',
      categoryId: req.query.categoryId,
      level: req.query.level,
    });

    res.status(200).json({
      success: true,
      message: 'Published courses retrieved successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getCourseById = async (req, res, next) => {
  try {
    const course = await publicCourseService.getPublishedCourseById(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message: 'Course details retrieved successfully.',
      data: { course },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllCourses,
  getCourseById,
};
