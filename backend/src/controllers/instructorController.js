
const instructorService = require('../services/instructorService');

const validateInstructor = (body, creating = false) => {
  if (
    creating &&
    (!body.fullName || typeof body.fullName !== 'string' || !body.fullName.trim())
  ) {
    return 'Full name is required.';
  }

  if (
    creating &&
    (!body.email || typeof body.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email))
  ) {
    return 'A valid email address is required.';
  }

  if (creating && (!body.password || body.password.length < 12)) {
    return 'Password must contain at least 12 characters.';
  }

  if (
    body.fullName !== undefined &&
    (typeof body.fullName !== 'string' || !body.fullName.trim())
  ) {
    return 'Full name must be a non-empty string.';
  }

  if (
    body.email !== undefined &&
    (typeof body.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email))
  ) {
    return 'A valid email address is required.';
  }

  if (
    body.password !== undefined &&
    (typeof body.password !== 'string' || body.password.length < 12)
  ) {
    return 'Password must contain at least 12 characters.';
  }

  if (
    body.profileImage !== undefined &&
    body.profileImage !== null &&
    typeof body.profileImage !== 'string'
  ) {
    return 'Profile image must be a URL string or null.';
  }

  return null;
};

const getAllInstructors = async (req, res, next) => {
  try {
    const result = await instructorService.getAllInstructors({
      page: req.query.page,
      limit: req.query.limit,
      search: req.query.search || '',
    });

    res.status(200).json({
      success: true,
      message: 'Instructors retrieved successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getInstructorById = async (req, res, next) => {
  try {
    const instructor = await instructorService.getInstructorById(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Instructor retrieved successfully.',
      data: instructor,
    });
  } catch (error) {
    next(error);
  }
};

const createInstructor = async (req, res, next) => {
  try {
    const validationError = validateInstructor(req.body, true);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const instructor = await instructorService.createInstructor(req.body);

    res.status(201).json({
      success: true,
      message: 'Instructor created successfully.',
      data: instructor,
    });
  } catch (error) {
    next(error);
  }
};

const updateInstructor = async (req, res, next) => {
  try {
    const validationError = validateInstructor(req.body);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const instructor = await instructorService.updateInstructor(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: 'Instructor updated successfully.',
      data: instructor,
    });
  } catch (error) {
    next(error);
  }
};

const updateInstructorStatus = async (req, res, next) => {
  try {
    if (typeof req.body.isActive !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'isActive must be true or false.',
      });
    }

    const instructor = await instructorService.updateInstructorStatus(
      req.params.id,
      req.body.isActive
    );

    res.status(200).json({
      success: true,
      message: 'Instructor status updated successfully.',
      data: instructor,
    });
  } catch (error) {
    next(error);
  }
};

const deleteInstructor = async (req, res, next) => {
  try {
    await instructorService.deleteInstructor(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Instructor deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllInstructors,
  getInstructorById,
  createInstructor,
  updateInstructor,
  updateInstructorStatus,
  deleteInstructor,
};
