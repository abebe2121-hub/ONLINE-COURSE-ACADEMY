
const adminService = require('../services/adminService');

const getDashboardStats = async (req, res, next) => {
  try {
    const stats = await adminService.getDashboardStats();

    res.status(200).json({
      success: true,
      message: 'Admin dashboard statistics retrieved successfully.',
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

const getAllStudents = async (req, res, next) => {
  try {
    const result = await adminService.getAllStudents({
      page: req.query.page,
      limit: req.query.limit,
      search: req.query.search || '',
    });

    res.status(200).json({
      success: true,
      message: 'Students retrieved successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getStudentById = async (req, res, next) => {
  try {
    const student = await adminService.getStudentById(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Student details retrieved successfully.',
      data: { student },
    });
  } catch (error) {
    next(error);
  }
};

const updateStudentStatus = async (req, res, next) => {
  try {
    const { isActive } = req.body;

    if (typeof isActive !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'isActive must be true or false.',
      });
    }

    const student = await adminService.updateStudentStatus(
      req.params.id,
      isActive
    );

    res.status(200).json({
      success: true,
      message: 'Student account status updated successfully.',
      data: { student },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
  getAllStudents,
  getStudentById,
  updateStudentStatus,
};
