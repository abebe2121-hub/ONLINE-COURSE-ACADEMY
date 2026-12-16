
const { Category, Course } = require('../models');
const { Op } = require('sequelize');

const createSlug = (value) => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
};

const getUniqueSlug = async (name, excludeId = null) => {
  const baseSlug = createSlug(name);
  let slug = baseSlug;
  let counter = 1;

  while (true) {
    const where = { slug };

    if (excludeId) {
      where.id = { [Op.ne]: excludeId };
    }

    const existing = await Category.findOne({ where });

    if (!existing) return slug;

    slug = `${baseSlug}-${counter}`;
    counter++;
  }
};

const getAllCategories = async ({ page = 1, limit = 10, search = '' } = {}) => {
  page = Math.max(1, Number(page) || 1);
  limit = Math.min(100, Math.max(1, Number(limit) || 10));

  const where = {};

  if (search.trim()) {
    where.name = { [Op.like]: `%${search.trim()}%` };
  }

  const result = await Category.findAndCountAll({
    where,
    limit,
    offset: (page - 1) * limit,
    order: [['createdAt', 'DESC']],
  });

  return {
    totalCategories: result.count,
    currentPage: page,
    totalPages: Math.ceil(result.count / limit),
    categories: result.rows,
  };
};

const getCategoryById = async (id) => {
  const category = await Category.findByPk(id, {
    include: [{
      model: Course,
      as: 'courses',
      attributes: ['id', 'title', 'slug', 'status'],
      required: false,
    }],
  });

  if (!category) {
    const error = new Error('Category not found.');
    error.statusCode = 404;
    throw error;
  }

  return category;
};

const createCategory = async (data) => {
  const name = data.name.trim();

  const existing = await Category.findOne({
    where: { name },
  });

  if (existing) {
    const error = new Error('A category with this name already exists.');
    error.statusCode = 409;
    throw error;
  }

  const slug = await getUniqueSlug(name);

  return Category.create({
    name,
    slug,
    description: data.description || null,
    image: data.image || null,
    isActive: data.isActive !== undefined ? data.isActive : true,
  });
};

const updateCategory = async (id, data) => {
  const category = await Category.findByPk(id);

  if (!category) {
    const error = new Error('Category not found.');
    error.statusCode = 404;
    throw error;
  }

  if (data.name !== undefined) {
    const name = data.name.trim();

    const duplicate = await Category.findOne({
      where: {
        name,
        id: { [Op.ne]: id },
      },
    });

    if (duplicate) {
      const error = new Error('Another category already uses this name.');
      error.statusCode = 409;
      throw error;
    }

    category.name = name;
    category.slug = await getUniqueSlug(name, id);
  }

  if (data.description !== undefined) {
    category.description = data.description;
  }

  if (data.image !== undefined) {
    category.image = data.image;
  }

  if (data.isActive !== undefined) {
    category.isActive = data.isActive;
  }

  await category.save();

  return category;
};

const deleteCategory = async (id) => {
  const category = await Category.findByPk(id);

  if (!category) {
    const error = new Error('Category not found.');
    error.statusCode = 404;
    throw error;
  }

  const courseCount = await Course.count({
    where: { categoryId: id },
  });

  if (courseCount > 0) {
    const error = new Error(
      'Cannot delete this category because courses are assigned to it. Reassign those courses first.'
    );
    error.statusCode = 409;
    throw error;
  }

  await category.destroy();

  return true;
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};
