
const { Lesson, Module } = require('../models');

const {
  uploadVideoToCloudinary,
  uploadVideoFromUrlToCloudinary,
  deleteVideoFromCloudinary,
} = require('./videoUploadService');

// Convert a YouTube URL into a standard YouTube URL.
// Returns null when the URL is not a supported YouTube link.
const getYouTubeUrl = (videoUrl) => {
  if (typeof videoUrl !== 'string' || !videoUrl.trim()) {
    return null;
  }

  try {
    const parsedUrl = new URL(videoUrl.trim());
    const hostname = parsedUrl.hostname.toLowerCase();

    let videoId = null;

    if (hostname === 'youtu.be') {
      videoId = parsedUrl.pathname.split('/').filter(Boolean)[0];
    } else if (
      hostname === 'youtube.com' ||
      hostname === 'www.youtube.com' ||
      hostname === 'm.youtube.com' ||
      hostname === 'music.youtube.com' ||
      hostname === 'youtube-nocookie.com' ||
      hostname === 'www.youtube-nocookie.com'
    ) {
      if (parsedUrl.pathname === '/watch') {
        videoId = parsedUrl.searchParams.get('v');
      } else {
        const parts = parsedUrl.pathname.split('/').filter(Boolean);

        if (
          ['embed', 'shorts', 'live', 'v'].includes(parts[0])
        ) {
          videoId = parts[1];
        }
      }
    }

    if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      return null;
    }

    return `https://www.youtube.com/watch?v=${videoId}`;
  } catch {
    return null;
  }
};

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
      videoPublicId: uploadedVideo.videoPublicId || null,
      durationSeconds: uploadedVideo.durationSeconds || 0,
    });
  } catch (error) {
    // Clean up the new Cloudinary upload if database saving fails.
    if (uploadedVideo.videoPublicId) {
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
    }

    throw error;
  }

  // Delete the previous Cloudinary video after saving the new video.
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

// Import a video from a URL.
// YouTube URLs are saved directly; direct video URLs use Cloudinary.
const uploadLessonVideoFromUrl = async (id, videoUrl) => {
  const lesson = await Lesson.findByPk(id);

  if (!lesson) {
    throw new Error('Lesson not found.');
  }

  if (typeof videoUrl !== 'string' || !videoUrl.trim()) {
    throw new Error('Please provide a video URL.');
  }

  const youtubeUrl = getYouTubeUrl(videoUrl);

  if (youtubeUrl) {
    return saveUploadedVideo(lesson, {
      videoUrl: youtubeUrl,
      videoPublicId: null,
      durationSeconds: 0,
    });
  }

  // Non-YouTube URLs must be direct, publicly accessible video URLs.
  const uploadedVideo = await uploadVideoFromUrlToCloudinary(
    videoUrl.trim()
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
