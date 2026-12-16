
const lessonService = require('../services/lessonService');

// Get all lessons.
exports.getAllLessons = async (req, res, next) => {
  try {
    const lessons = await lessonService.getAllLessons(
      req.query.moduleId
    );

    res.status(200).json({
      success: true,
      count: lessons.length,
      data: lessons,
    });
  } catch (error) {
    next(error);
  }
};

// Get one lesson.
exports.getLessonById = async (req, res, next) => {
  try {
    const lesson = await lessonService.getLessonById(
      req.params.id
    );

    res.status(200).json({
      success: true,
      data: lesson,
    });
  } catch (error) {
    next(error);
  }
};

// Create a lesson.
exports.createLesson = async (req, res, next) => {
  try {
    const lesson = await lessonService.createLesson(req.body);

    res.status(201).json({
      success: true,
      message: 'Lesson created successfully.',
      data: lesson,
    });
  } catch (error) {
    next(error);
  }
};

// Update a lesson.
exports.updateLesson = async (req, res, next) => {
  try {
    const lesson = await lessonService.updateLesson(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: 'Lesson updated successfully.',
      data: lesson,
    });
  } catch (error) {
    next(error);
  }
};

// Upload a video from the computer.
exports.uploadLessonVideo = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please select a video file.',
      });
    }

    const lesson = await lessonService.uploadLessonVideo(
      req.params.id,
      req.file.buffer
    );

    res.status(200).json({
      success: true,
      message: 'Lesson video uploaded successfully.',
      data: {
        lessonId: lesson.id,
        videoUrl: lesson.videoUrl,
        videoPublicId: lesson.videoPublicId,
        durationSeconds: lesson.durationSeconds,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Upload a video from an online URL.
exports.uploadLessonVideoFromUrl = async (req, res, next) => {
  try {
    const lesson = await lessonService.uploadLessonVideoFromUrl(
      req.params.id,
      req.body.videoUrl
    );

    res.status(200).json({
      success: true,
      message: 'Online lesson video uploaded successfully.',
      data: {
        lessonId: lesson.id,
        videoUrl: lesson.videoUrl,
        videoPublicId: lesson.videoPublicId,
        durationSeconds: lesson.durationSeconds,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Delete a lesson.
exports.deleteLesson = async (req, res, next) => {
  try {
    await lessonService.deleteLesson(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Lesson deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};
