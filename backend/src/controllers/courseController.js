
const courseService = require('../services/courseService');

const validLevels = ['beginner', 'intermediate', 'advanced'];
const validStatuses = ['draft', 'published', 'archived'];

const validateCourseFields = (body, creating = false) => {
  if (creating && (!body.title || typeof body.title !== 'string' || !body.title.trim())) {
    return 'Course title is required.';
  }

  if (creating && (!body.description || typeof body.description !== 'string' || !body.description.trim())) {
    return 'Course description is required.';
  }

  if (creating && body.categoryId === undefined) {
    return 'Category ID is required.';
  }

  if (body.title !== undefined &&
      (typeof body.title !== 'string' || !body.title.trim())) {
    return 'Course title must be a non-empty string.';
  }

  if (body.description !== undefined &&
      (typeof body.description !== 'string' || !body.description.trim())) {
    return 'Course description must be a non-empty string.';
  }

  if (body.level !== undefined && !validLevels.includes(body.level)) {
    return 'Level must be beginner, intermediate, or advanced.';
  }

  if (body.status !== undefined && !validStatuses.includes(body.status)) {
    return 'Status must be draft, published, or archived.';
  }

  if (body.price !== undefined &&
      (!Number.isFinite(Number(body.price)) || Number(body.price) < 0)) {
    return 'Price must be a valid non-negative number.';
  }

  if (body.durationHours !== undefined &&
      (!Number.isInteger(Number(body.durationHours)) || Number(body.durationHours) < 0)) {
    return 'Duration must be a non-negative whole number.';
  }

  if (body.categoryId !== undefined &&
      (!Number.isInteger(Number(body.categoryId)) || Number(body.categoryId) <= 0)) {
    return 'Category ID must be a positive integer.';
  }

  if (body.instructorId !== undefined &&
      body.instructorId !== null &&
      (!Number.isInteger(Number(body.instructorId)) || Number(body.instructorId) <= 0)) {
    return 'Instructor ID must be a positive integer or null.';
  }

  if (body.isFeatured !== undefined && typeof body.isFeatured !== 'boolean') {
    return 'isFeatured must be true or false.';
  }

  return null;
};

const getAllCourses = async (req, res, next) => {
  try {
    const result = await courseService.getAllCourses({
      page: req.query.page,
      limit: req.query.limit,
      search: req.query.search || '',
      status: req.query.status || '',
      categoryId: req.query.categoryId || '',
    });

    res.status(200).json({
      success: true,
      message: 'Courses retrieved successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getCourseById = async (req, res, next) => {
  try {
    const course = await courseService.getCourseById(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Course retrieved successfully.',
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

const createCourse = async (req, res, next) => {
  try {
    const validationError = validateCourseFields(req.body, true);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const course = await courseService.createCourse(req.body);

    res.status(201).json({
      success: true,
      message: 'Course created successfully.',
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

const updateCourse = async (req, res, next) => {
  try {
    const validationError = validateCourseFields(req.body);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const course = await courseService.updateCourse(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: 'Course updated successfully.',
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

const deleteCourse = async (req, res, next) => {
  try {
    await courseService.deleteCourse(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Course deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
};
