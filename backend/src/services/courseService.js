
const { Op } = require('sequelize');
const {
  Course,
  Category,
  User,
  Enrollment,
  Module,
} = require('../models');

const createSlug = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const getUniqueSlug = async (title, excludeId = null) => {
  const baseSlug = createSlug(title);

  if (!baseSlug) {
    const error = new Error('Course title must contain letters or numbers.');
    error.statusCode = 400;
    throw error;
  }

  let slug = baseSlug;
  let counter = 1;

  while (true) {
    const where = { slug };

    if (excludeId) {
      where.id = { [Op.ne]: excludeId };
    }

    const existing = await Course.findOne({ where });

    if (!existing) return slug;

    slug = `${baseSlug}-${counter}`;
    counter++;
  }
};

const validateCategory = async (categoryId) => {
  const category = await Category.findByPk(categoryId);

  if (!category) {
    const error = new Error('Selected category does not exist.');
    error.statusCode = 400;
    throw error;
  }

  if (!category.isActive) {
    const error = new Error('Selected category is inactive.');
    error.statusCode = 400;
    throw error;
  }
};

const validateInstructor = async (instructorId) => {
  if (instructorId === null || instructorId === undefined || instructorId === '') {
    return null;
  }

  const instructor = await User.findOne({
    where: {
      id: instructorId,
      role: 'instructor',
      isActive: true,
    },
  });

  if (!instructor) {
    const error = new Error('Active instructor account not found.');
    error.statusCode = 400;
    throw error;
  }

  return instructor.id;
};

const getAllCourses = async ({
  page = 1,
  limit = 10,
  search = '',
  status = '',
  categoryId = '',
} = {}) => {
  page = Math.max(1, Number(page) || 1);
  limit = Math.min(100, Math.max(1, Number(limit) || 10));

  const where = {};

  if (search.trim()) {
    where[Op.or] = [
      { title: { [Op.like]: `%${search.trim()}%` } },
      { description: { [Op.like]: `%${search.trim()}%` } },
    ];
  }

  if (status) {
    if (!['draft', 'published', 'archived'].includes(status)) {
      const error = new Error('Invalid course status.');
      error.statusCode = 400;
      throw error;
    }

    where.status = status;
  }

  if (categoryId) {
    const parsedCategoryId = Number(categoryId);

    if (!Number.isInteger(parsedCategoryId) || parsedCategoryId <= 0) {
      const error = new Error('Invalid category ID.');
      error.statusCode = 400;
      throw error;
    }

    where.categoryId = parsedCategoryId;
  }

  const result = await Course.findAndCountAll({
    where,
    limit,
    offset: (page - 1) * limit,
    order: [['createdAt', 'DESC']],
  });

  return {
    totalCourses: result.count,
    currentPage: page,
    totalPages: Math.ceil(result.count / limit),
    courses: result.rows,
  };
};

const getCourseById = async (id) => {
  const course = await Course.findByPk(id);

  if (!course) {
    const error = new Error('Course not found.');
    error.statusCode = 404;
    throw error;
  }

  return course;
};

const createCourse = async (data) => {
  await validateCategory(data.categoryId);

  const instructorId = await validateInstructor(data.instructorId);
  const slug = await getUniqueSlug(data.title);

  return Course.create({
    title: data.title.trim(),
    slug,
    description: data.description.trim(),
    shortDescription: data.shortDescription || null,
    thumbnail: data.thumbnail || null,
    price: data.price ?? 0,
    level: data.level || 'beginner',
    status: data.status || 'draft',
    durationHours: data.durationHours ?? 0,
    isFeatured: data.isFeatured ?? false,
    instructorId,
    categoryId: Number(data.categoryId),
  });
};

const updateCourse = async (id, data) => {
  const course = await Course.findByPk(id);

  if (!course) {
    const error = new Error('Course not found.');
    error.statusCode = 404;
    throw error;
  }

  if (data.categoryId !== undefined) {
    await validateCategory(data.categoryId);
    course.categoryId = Number(data.categoryId);
  }

  if (data.instructorId !== undefined) {
    course.instructorId = await validateInstructor(data.instructorId);
  }

  if (data.title !== undefined) {
    const title = data.title.trim();

    if (!title) {
      const error = new Error('Course title cannot be empty.');
      error.statusCode = 400;
      throw error;
    }

    course.title = title;
    course.slug = await getUniqueSlug(title, course.id);
  }

  const editableFields = [
    'description',
    'shortDescription',
    'thumbnail',
    'price',
    'level',
    'status',
    'durationHours',
    'isFeatured',
  ];

  for (const field of editableFields) {
    if (data[field] !== undefined) {
      course[field] = data[field];
    }
  }

  await course.save();

  return course;
};

const deleteCourse = async (id) => {
  const course = await Course.findByPk(id);

  if (!course) {
    const error = new Error('Course not found.');
    error.statusCode = 404;
    throw error;
  }

  const enrollmentCount = await Enrollment.count({
    where: { courseId: id },
  });

  const moduleCount = await Module.count({
    where: { courseId: id },
  });

  if (enrollmentCount > 0 || moduleCount > 0) {
    const error = new Error(
      'Cannot delete a course that has enrollments or modules. Archive it instead.'
    );
    error.statusCode = 409;
    throw error;
  }

  await course.destroy();

  return true;
};

module.exports = {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
};
