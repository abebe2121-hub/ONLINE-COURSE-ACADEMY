
const { Module, Course, Lesson } = require('../models');

const getAllModules = async (courseId) => {
  const where = {};

  if (courseId) {
    where.courseId = courseId;
  }

  return Module.findAll({
    where,
    include: [
      {
        model: Course,
        as: 'course',
        attributes: ['id', 'title'],
      },
      {
        model: Lesson,
        as: 'lessons',
        attributes: ['id', 'title', 'order', 'isPublished'],
      },
    ],
    order: [['order', 'ASC'], ['id', 'ASC']],
  });
};

const getModuleById = async (id) => {
  const module = await Module.findByPk(id, {
    include: [
      {
        model: Course,
        as: 'course',
        attributes: ['id', 'title'],
      },
      {
        model: Lesson,
        as: 'lessons',
      },
    ],
  });

  if (!module) {
    throw new Error('Module not found.');
  }

  return module;
};

const createModule = async (data) => {
  const course = await Course.findByPk(data.courseId);

  if (!course) {
    throw new Error('Course not found.');
  }

  return Module.create({
    title: data.title,
    description: data.description || null,
    order: data.order ?? 1,
    isPublished: data.isPublished ?? false,
    courseId: data.courseId,
  });
};

const updateModule = async (id, data) => {
  const module = await Module.findByPk(id);

  if (!module) {
    throw new Error('Module not found.');
  }

  const allowedFields = [
    'title',
    'description',
    'order',
    'isPublished',
    'courseId',
  ];

  const updates = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      updates[field] = data[field];
    }
  }

  if (updates.courseId !== undefined) {
    const course = await Course.findByPk(updates.courseId);

    if (!course) {
      throw new Error('Course not found.');
    }
  }

  await module.update(updates);

  return module;
};

const deleteModule = async (id) => {
  const module = await Module.findByPk(id);

  if (!module) {
    throw new Error('Module not found.');
  }

  const lessonCount = await Lesson.count({
    where: { moduleId: id },
  });

  if (lessonCount > 0) {
    throw new Error(
      'Cannot delete a module containing lessons. Delete its lessons first.'
    );
  }

  await module.destroy();

  return true;
};

module.exports = {
  getAllModules,
  getModuleById,
  createModule,
  updateModule,
  deleteModule,
};
