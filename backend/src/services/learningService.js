
const {
  Course,
  Module,
  Lesson,
  Enrollment,
  LessonProgress,
} = require('../models');

const { Op } = require('sequelize');

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const verifyEnrollment = async (userId, courseId) => {
  const enrollment = await Enrollment.findOne({
    where: {
      userId,
      courseId,
      status: { [Op.in]: ['active', 'completed'] },
    },
  });

  if (!enrollment) {
    throw createError('You must enroll in this course to access its lessons.', 403);
  }

  return enrollment;
};

// Get published course modules and lessons
const getCourseContent = async (userId, courseId) => {
  const course = await Course.findOne({
    where: {
      id: courseId,
      status: 'published',
    },
    attributes: ['id', 'title', 'slug', 'description', 'thumbnail'],
    include: [
      {
        model: Module,
        as: 'modules',
        where: { isPublished: true },
        required: false,
        attributes: ['id', 'title', 'description', 'order'],
        include: [
          {
            model: Lesson,
            as: 'lessons',
            where: { isPublished: true },
            required: false,
            attributes: [
              'id',
              'title',
              'description',
              'durationSeconds',
              'order',
              'isPreview',
            ],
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
    throw createError('Published course not found.', 404);
  }

  await verifyEnrollment(userId, course.id);

  return course;
};

// Open a lesson and return its video URL
const getLesson = async (userId, lessonId) => {
  const lesson = await Lesson.findOne({
    where: {
      id: lessonId,
      isPublished: true,
    },
    include: [
      {
        model: Module,
        as: 'module',
        where: { isPublished: true },
        required: true,
        include: [
          {
            model: Course,
            as: 'course',
            where: { status: 'published' },
            required: true,
            attributes: ['id', 'title'],
          },
        ],
      },
    ],
  });

  if (!lesson) {
    throw createError('Published lesson not found.', 404);
  }

  await verifyEnrollment(userId, lesson.module.courseId);

  const progress = await LessonProgress.findOne({
    where: {
      userId,
      lessonId: lesson.id,
    },
  });

  return {
    lesson,
    progress,
  };
};

// Save lesson progress and update course enrollment progress
const updateLessonProgress = async (userId, lessonId, data) => {
  const lesson = await Lesson.findOne({
    where: {
      id: lessonId,
      isPublished: true,
    },
    include: [
      {
        model: Module,
        as: 'module',
        where: { isPublished: true },
        required: true,
        attributes: ['id', 'courseId'],
        include: [
          {
            model: Course,
            as: 'course',
            where: { status: 'published' },
            required: true,
            attributes: ['id'],
          },
        ],
      },
    ],
  });

  if (!lesson) {
    throw createError('Published lesson not found.', 404);
  }

  const enrollment = await verifyEnrollment(userId, lesson.module.courseId);

  const watchedSeconds = Number(data.watchedSeconds);

  if (
    !Number.isInteger(watchedSeconds) ||
    watchedSeconds < 0
  ) {
    throw createError('watchedSeconds must be a non-negative whole number.', 400);
  }

  if (watchedSeconds > lesson.durationSeconds) {
    throw createError('Watched time cannot exceed the lesson duration.', 400);
  }

  if (
    data.isCompleted !== undefined &&
    typeof data.isCompleted !== 'boolean'
  ) {
    throw createError('isCompleted must be true or false.', 400);
  }

  const isCompleted =
    data.isCompleted === true ||
    (lesson.durationSeconds > 0 &&
      watchedSeconds >= lesson.durationSeconds);

  let progress = await LessonProgress.findOne({
    where: { userId, lessonId: lesson.id },
  });

  if (progress) {
    progress.watchedSeconds = Math.max(
      progress.watchedSeconds,
      watchedSeconds
    );

    progress.isCompleted = progress.isCompleted || isCompleted;

    if (progress.isCompleted && !progress.completedAt) {
      progress.completedAt = new Date();
    }

    await progress.save();
  } else {
    progress = await LessonProgress.create({
      userId,
      lessonId: lesson.id,
      watchedSeconds,
      isCompleted,
      completedAt: isCompleted ? new Date() : null,
    });
  }

  const publishedLessons = await Lesson.findAll({
    where: { isPublished: true },
    attributes: ['id'],
    include: [
      {
        model: Module,
        as: 'module',
        where: {
          courseId: lesson.module.courseId,
          isPublished: true,
        },
        required: true,
        attributes: [],
      },
    ],
  });

  const lessonIds = publishedLessons.map((item) => item.id);

  const totalLessons = lessonIds.length;

  const completedLessons = totalLessons
    ? await LessonProgress.count({
        where: {
          userId,
          lessonId: { [Op.in]: lessonIds },
          isCompleted: true,
        },
      })
    : 0;

  const percentage = totalLessons
    ? Number(((completedLessons / totalLessons) * 100).toFixed(2))
    : 0;

  enrollment.progress = percentage;

  if (percentage >= 100) {
    enrollment.status = 'completed';
    enrollment.completedAt = enrollment.completedAt || new Date();
  } else {
    enrollment.status = 'active';
    enrollment.completedAt = null;
  }

  await enrollment.save();

  return {
    progress,
    courseProgress: {
      totalLessons,
      completedLessons,
      percentage,
      enrollmentStatus: enrollment.status,
    },
  };
};

module.exports = {
  getCourseContent,
  getLesson,
  updateLessonProgress,
};
