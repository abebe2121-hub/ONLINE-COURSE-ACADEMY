
const learningService = require('../services/learningService');

const getCourseContent = async (req, res, next) => {
  try {
    const course = await learningService.getCourseContent(
      req.user.id,
      req.params.courseId
    );

    res.status(200).json({
      success: true,
      message: 'Course learning content retrieved successfully.',
      data: { course },
    });
  } catch (error) {
    next(error);
  }
};

const getLesson = async (req, res, next) => {
  try {
    const result = await learningService.getLesson(
      req.user.id,
      req.params.lessonId
    );

    res.status(200).json({
      success: true,
      message: 'Lesson retrieved successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updateLessonProgress = async (req, res, next) => {
  try {
    const result = await learningService.updateLessonProgress(
      req.user.id,
      req.params.lessonId,
      req.body
    );

    res.status(200).json({
      success: true,
      message: 'Lesson progress updated successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCourseContent,
  getLesson,
  updateLessonProgress,
};
