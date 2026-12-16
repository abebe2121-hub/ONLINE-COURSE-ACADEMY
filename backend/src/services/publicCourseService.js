
const {
  Course,
  Category,
  User,
  Module,
  Lesson,
} = require('../models');

const getAllPublishedCourses = async ({
  page = 1,
  limit = 10,
  search = '',
  categoryId,
  level,
}) => {
  const { Op } = require('sequelize');

  const currentPage = Math.max(parseInt(page, 10) || 1, 1);
  const pageSize = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 50);

  const where = {
    status: 'published',
  };

  if (search.trim()) {
    where.title = {
      [Op.like]: `%${search.trim()}%`,
    };
  }

  if (categoryId) {
    where.categoryId = categoryId;
  }

  if (level) {
    where.level = level;
  }

  const { count, rows } = await Course.findAndCountAll({
    where,
    attributes: [
      'id',
      'title',
      'slug',
      'shortDescription',
      'thumbnail',
      'price',
      'level',
      'durationHours',
      'isFeatured',
      'categoryId',
      'instructorId',
      'createdAt',
    ],
    include: [
      {
        model: Category,
        as: 'category',
        attributes: ['id', 'name', 'description'],
      },
      {
        model: User,
        as: 'instructor',
        attributes: ['id', 'fullName', 'profileImage'],
      },
    ],
    limit: pageSize,
    offset: (currentPage - 1) * pageSize,
    order: [['createdAt', 'DESC']],
    distinct: true,
  });

  return {
    totalCourses: count,
    currentPage,
    totalPages: Math.ceil(count / pageSize),
    courses: rows,
  };
};

const getPublishedCourseById = async (courseId) => {
  const course = await Course.findOne({
    where: {
      id: courseId,
      status: 'published',
    },
    attributes: [
      'id',
      'title',
      'slug',
      'description',
      'shortDescription',
      'thumbnail',
      'price',
      'level',
      'durationHours',
      'isFeatured',
      'categoryId',
      'instructorId',
      'createdAt',
    ],
    include: [
      {
        model: Category,
        as: 'category',
        attributes: ['id', 'name', 'description'],
      },
      {
        model: User,
        as: 'instructor',
        attributes: ['id', 'fullName', 'profileImage'],
      },
      {
        model: Module,
        as: 'modules',
        attributes: ['id', 'title', 'description', 'order'],
        where: {
          isPublished: true,
        },
        required: false,
        include: [
          {
            model: Lesson,
            as: 'lessons',
            attributes: [
              'id',
              'title',
              'description',
              'durationSeconds',
              'order',
              'isPreview',
            ],
            where: {
              isPublished: true,
            },
            required: false,
          },
        ],
      },
    ],
    order: [
      [{ model: Module, as: 'modules' }, 'order', 'ASC'],
      [
        { model: Module, as: 'modules' },
        { model: Lesson, as: 'lessons' },
        'order',
        'ASC',
      ],
    ],
  });

  if (!course) {
    const error = new Error('Published course not found.');
    error.statusCode = 404;
    throw error;
  }

  return course;
};

module.exports = {
  getAllPublishedCourses,
  getPublishedCourseById,
};
