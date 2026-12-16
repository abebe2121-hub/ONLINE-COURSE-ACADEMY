
const studentQuizService = require('../services/studentQuizService');

const getLessonQuizzes = async (req, res, next) => {
  try {
    const quizzes = await studentQuizService.getLessonQuizzes(
      req.user.id,
      req.params.lessonId
    );

    res.status(200).json({
      success: true,
      message: 'Published quizzes retrieved successfully.',
      data: { quizzes },
    });
  } catch (error) {
    next(error);
  }
};

const getQuiz = async (req, res, next) => {
  try {
    const quiz = await studentQuizService.getQuiz(
      req.user.id,
      req.params.quizId
    );

    res.status(200).json({
      success: true,
      message: 'Quiz retrieved successfully.',
      data: { quiz },
    });
  } catch (error) {
    next(error);
  }
};

const startQuiz = async (req, res, next) => {
  try {
    const attempt = await studentQuizService.startQuiz(
      req.user.id,
      req.params.quizId
    );

    res.status(201).json({
      success: true,
      message: attempt.message,
      data: { attempt },
    });
  } catch (error) {
    next(error);
  }
};

const submitQuiz = async (req, res, next) => {
  try {
    const result = await studentQuizService.submitQuiz(
      req.user.id,
      req.params.quizId,
      req.body.attemptId,
      req.body.answers
    );

    res.status(200).json({
      success: true,
      message: 'Quiz submitted successfully.',
      data: { result },
    });
  } catch (error) {
    next(error);
  }
};

const getQuizResults = async (req, res, next) => {
  try {
    const results = await studentQuizService.getQuizResults(
      req.user.id,
      req.params.quizId
    );

    res.status(200).json({
      success: true,
      message: 'Quiz results retrieved successfully.',
      data: { results },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getLessonQuizzes,
  getQuiz,
  startQuiz,
  submitQuiz,
  getQuizResults,
};
