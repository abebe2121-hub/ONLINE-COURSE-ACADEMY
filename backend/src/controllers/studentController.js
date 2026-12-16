
const studentService = require('../services/studentService');

const getProfile = async (req, res, next) => {
  try {
    const student = await studentService.getStudentProfile(req.user.id);

    res.status(200).json({
      success: true,
      message: 'Student profile retrieved successfully.',
      data: { student },
    });
  } catch (error) {
    next(error);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const student = await studentService.updateStudentProfile(
      req.user.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: 'Student profile updated successfully.',
      data: { student },
    });
  } catch (error) {
    next(error);
  }
};

const getDashboard = async (req, res, next) => {
  try {
    const dashboard = await studentService.getStudentDashboard(req.user.id);

    res.status(200).json({
      success: true,
      message: 'Student dashboard retrieved successfully.',
      data: dashboard,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfile,
  updateProfile,
  getDashboard,
};
