
const { Lesson, Module } = require('../models');

const {
  uploadVideoToCloudinary,
  uploadVideoFromUrlToCloudinary,
  deleteVideoFromCloudinary,
} = require('./videoUploadService');

// Get all lessons.
const getAllLessons = async (moduleId) => {
  const where = {};

  if (moduleId) {
    where.moduleId = moduleId;
  }

  return Lesson.findAll({
    where,
    include: [
      {
        model: Module,
        as: 'module',
        attributes: ['id', 'title', 'courseId'],
      },
    ],
    order: [
      ['order', 'ASC'],
      ['id', 'ASC'],
    ],
  });
};

// Get one lesson.
const getLessonById = async (id) => {
  const lesson = await Lesson.findByPk(id, {
    include: [
      {
        model: Module,
        as: 'module',
        attributes: ['id', 'title', 'courseId'],
      },
    ],
  });

  if (!lesson) {
    throw new Error('Lesson not found.');
  }

  return lesson;
};

// Create a lesson.
const createLesson = async (data) => {
  const module = await Module.findByPk(data.moduleId);

  if (!module) {
    throw new Error('Module not found.');
  }

  return Lesson.create({
    title: data.title,
    description: data.description || null,
    videoUrl: data.videoUrl || null,
    videoPublicId: data.videoPublicId || null,
    durationSeconds: data.durationSeconds || 0,
    order: data.order || 1,
    isPreview: data.isPreview || false,
    isPublished: data.isPublished || false,
    moduleId: data.moduleId,
  });
};

// Update a lesson.
const updateLesson = async (id, data) => {
  const lesson = await Lesson.findByPk(id);

  if (!lesson) {
    throw new Error('Lesson not found.');
  }

  if (data.moduleId !== undefined) {
    const module = await Module.findByPk(data.moduleId);

    if (!module) {
      throw new Error('Module not found.');
    }
  }

  await lesson.update(data);

  return lesson;
};

// Save uploaded video information in MySQL.
const saveUploadedVideo = async (lesson, uploadedVideo) => {
  const oldPublicId = lesson.videoPublicId;

  try {
    await lesson.update({
      videoUrl: uploadedVideo.videoUrl,
      videoPublicId: uploadedVideo.videoPublicId,
      durationSeconds: uploadedVideo.durationSeconds,
    });
  } catch (error) {
    // Clean up the new Cloudinary upload if database saving fails.
    try {
      await deleteVideoFromCloudinary(
        uploadedVideo.videoPublicId
      );
    } catch (cleanupError) {
      console.error(
        'New video cleanup failed:',
        cleanupError.message
      );
    }

    throw error;
  }

  // Delete the previous video after successfully saving the new one.
  if (oldPublicId && oldPublicId !== uploadedVideo.videoPublicId) {
    try {
      await deleteVideoFromCloudinary(oldPublicId);
    } catch (error) {
      console.error(
        'Old video cleanup failed:',
        error.message
      );
    }
  }

  return lesson;
};

// Upload a video from the computer.
const uploadLessonVideo = async (id, fileBuffer) => {
  const lesson = await Lesson.findByPk(id);

  if (!lesson) {
    throw new Error('Lesson not found.');
  }

  const uploadedVideo = await uploadVideoToCloudinary(fileBuffer);

  return saveUploadedVideo(lesson, uploadedVideo);
};

// Upload a video directly from an online URL.
const uploadLessonVideoFromUrl = async (id, videoUrl) => {
  const lesson = await Lesson.findByPk(id);

  if (!lesson) {
    throw new Error('Lesson not found.');
  }

  const uploadedVideo = await uploadVideoFromUrlToCloudinary(
    videoUrl
  );

  return saveUploadedVideo(lesson, uploadedVideo);
};

// Delete a lesson.
const deleteLesson = async (id) => {
  const lesson = await Lesson.findByPk(id);

  if (!lesson) {
    throw new Error('Lesson not found.');
  }

  const oldPublicId = lesson.videoPublicId;

  await lesson.destroy();

  if (oldPublicId) {
    try {
      await deleteVideoFromCloudinary(oldPublicId);
    } catch (error) {
      console.error(
        'Cloudinary video deletion failed:',
        error.message
      );
    }
  }

  return true;
};

module.exports = {
  getAllLessons,
  getLessonById,
  createLesson,
  updateLesson,
  uploadLessonVideo,
  uploadLessonVideoFromUrl,
  deleteLesson,
};
