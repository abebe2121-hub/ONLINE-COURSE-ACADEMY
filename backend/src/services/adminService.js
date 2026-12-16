
const {
  User,
  Course,
  Category,
  Enrollment,
  Certificate,
} = require('../models');

const getDashboardStats = async () => {
  const [
    totalStudents,
    totalAdmins,
    totalInstructors,
    totalCourses,
    totalCategories,
    totalEnrollments,
    totalCertificates,
  ] = await Promise.all([
    User.count({ where: { role: 'student' } }),
    User.count({ where: { role: 'admin' } }),
    User.count({ where: { role: 'instructor' } }),
    Course.count(),
    Category.count(),
    Enrollment.count(),
    Certificate.count(),
  ]);

  return {
    totalStudents,
    totalAdmins,
    totalInstructors,
    totalCourses,
    totalCategories,
    totalEnrollments,
    totalCertificates,
  };
};

const getAllStudents = async ({ page = 1, limit = 10, search = '' }) => {
  const { Op } = require('sequelize');

  const safePage = Math.max(1, Number(page) || 1);
  const safeLimit = Math.min(100, Math.max(1, Number(limit) || 10));
  const offset = (safePage - 1) * safeLimit;

  const where = {
    role: 'student',
  };

  if (search.trim()) {
    where[Op.or] = [
      { fullName: { [Op.like]: `%${search.trim()}%` } },
      { email: { [Op.like]: `%${search.trim()}%` } },
    ];
  }

  const result = await User.findAndCountAll({
    where,
    attributes: [
      'id',
      'fullName',
      'email',
      'role',
      'isActive',
      'profileImage',
      'createdAt',
    ],
    limit: safeLimit,
    offset,
    order: [['createdAt', 'DESC']],
  });

  return {
    students: result.rows,
    pagination: {
      totalItems: result.count,
      currentPage: safePage,
      totalPages: Math.ceil(result.count / safeLimit),
      pageSize: safeLimit,
    },
  };
};

const getStudentById = async (studentId) => {
  const student = await User.findOne({
    where: {
      id: studentId,
      role: 'student',
    },
    attributes: [
      'id',
      'fullName',
      'email',
      'role',
      'isActive',
      'profileImage',
      'createdAt',
    ],
    include: [
      {
        model: Enrollment,
        attributes: ['id', 'status', 'progress', 'enrolledAt'],
        include: [
          {
            model: Course,
            attributes: ['id', 'title', 'thumbnail'],
          },
        ],
      },
    ],
  });

  if (!student) {
    const error = new Error('Student not found.');
    error.statusCode = 404;
    throw error;
  }

  return student;
};

const updateStudentStatus = async (studentId, isActive) => {
  const student = await User.findOne({
    where: {
      id: studentId,
      role: 'student',
    },
  });

  if (!student) {
    const error = new Error('Student not found.');
    error.statusCode = 404;
    throw error;
  }

  student.isActive = isActive;
  await student.save();

  return {
    id: student.id,
    fullName: student.fullName,
    email: student.email,
    isActive: student.isActive,
  };
};

module.exports = {
  getDashboardStats,
  getAllStudents,
  getStudentById,
  updateStudentStatus,
};
