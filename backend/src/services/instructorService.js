
const { Op } = require('sequelize');
const { User, Course } = require('../models');
const bcrypt = require('bcryptjs');

const safeInstructor = (instructor) => ({
  id: instructor.id,
  fullName: instructor.fullName,
  email: instructor.email,
  role: instructor.role,
  profileImage: instructor.profileImage,
  isActive: instructor.isActive,
  createdAt: instructor.createdAt,
  updatedAt: instructor.updatedAt,
});

const getAllInstructors = async ({
  page = 1,
  limit = 10,
  search = '',
} = {}) => {
  page = Math.max(1, Number(page) || 1);
  limit = Math.min(100, Math.max(1, Number(limit) || 10));

  const where = { role: 'instructor' };

  if (search.trim()) {
    where[Op.or] = [
      { fullName: { [Op.like]: `%${search.trim()}%` } },
      { email: { [Op.like]: `%${search.trim()}%` } },
    ];
  }

  const result = await User.findAndCountAll({
    where,
    attributes: {
      exclude: ['password'],
    },
    limit,
    offset: (page - 1) * limit,
    order: [['createdAt', 'DESC']],
  });

  return {
    totalInstructors: result.count,
    currentPage: page,
    totalPages: Math.ceil(result.count / limit),
    instructors: result.rows,
  };
};

const getInstructorById = async (id) => {
  const instructor = await User.findOne({
    where: { id, role: 'instructor' },
    attributes: { exclude: ['password'] },
    include: [{
      model: Course,
      as: 'instructedCourses',
      attributes: ['id', 'title', 'status', 'level'],
      required: false,
    }],
  });

  if (!instructor) {
    const error = new Error('Instructor not found.');
    error.statusCode = 404;
    throw error;
  }

  return instructor;
};

const createInstructor = async (data) => {
  const email = data.email.trim().toLowerCase();

  const existing = await User.findOne({ where: { email } });

  if (existing) {
    const error = new Error('An account with this email already exists.');
    error.statusCode = 409;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(data.password, 12);

  const instructor = await User.create({
    fullName: data.fullName.trim(),
    email,
    password: hashedPassword,
    role: 'instructor',
    profileImage: data.profileImage || null,
    isActive: true,
  });

  return safeInstructor(instructor);
};

const updateInstructor = async (id, data) => {
  const instructor = await User.findOne({
    where: { id, role: 'instructor' },
  });

  if (!instructor) {
    const error = new Error('Instructor not found.');
    error.statusCode = 404;
    throw error;
  }

  if (data.fullName !== undefined) {
    instructor.fullName = data.fullName.trim();
  }

  if (data.email !== undefined) {
    const email = data.email.trim().toLowerCase();

    const duplicate = await User.findOne({
      where: {
        email,
        id: { [Op.ne]: id },
      },
    });

    if (duplicate) {
      const error = new Error('Another account already uses this email.');
      error.statusCode = 409;
      throw error;
    }

    instructor.email = email;
  }

  if (data.profileImage !== undefined) {
    instructor.profileImage = data.profileImage;
  }

  if (data.password !== undefined) {
    instructor.password = await bcrypt.hash(data.password, 12);
  }

  await instructor.save();

  return safeInstructor(instructor);
};

const updateInstructorStatus = async (id, isActive) => {
  const instructor = await User.findOne({
    where: { id, role: 'instructor' },
  });

  if (!instructor) {
    const error = new Error('Instructor not found.');
    error.statusCode = 404;
    throw error;
  }

  instructor.isActive = isActive;
  await instructor.save();

  return safeInstructor(instructor);
};

const deleteInstructor = async (id) => {
  const instructor = await User.findOne({
    where: { id, role: 'instructor' },
  });

  if (!instructor) {
    const error = new Error('Instructor not found.');
    error.statusCode = 404;
    throw error;
  }

  const assignedCourses = await Course.count({
    where: { instructorId: id },
  });

  if (assignedCourses > 0) {
    const error = new Error(
      'Cannot delete an instructor who has assigned courses. Reassign the courses first.'
    );
    error.statusCode = 409;
    throw error;
  }

  await instructor.destroy();

  return true;
};

module.exports = {
  getAllInstructors,
  getInstructorById,
  createInstructor,
  updateInstructor,
  updateInstructorStatus,
  deleteInstructor,
};
