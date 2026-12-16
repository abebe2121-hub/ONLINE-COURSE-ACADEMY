
const {
  Quiz,
  Question,
  Answer,
  Lesson,
  Module,
  Course,
  Enrollment,
  QuizResult,
  sequelize,
} = require('../models');

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// Find a published lesson and verify student enrollment.
const getAccessibleLesson = async (userId, lessonId) => {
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

  const enrollment = await Enrollment.findOne({
    where: {
      userId,
      courseId: lesson.module.courseId,
      status: ['active', 'completed'],
    },
  });

  if (!enrollment) {
    throw createError('You must enroll in this course to access its quizzes.', 403);
  }

  return lesson;
};

// Find a published quiz and verify student enrollment.
const getAccessibleQuiz = async (userId, quizId) => {
  const quiz = await Quiz.findOne({
    where: {
      id: quizId,
      isPublished: true,
    },
    include: [
      {
        model: Lesson,
        as: 'lesson',
        where: { isPublished: true },
        required: true,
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
      },
    ],
  });

  if (!quiz) {
    throw createError('Published quiz not found.', 404);
  }

  await getAccessibleLesson(userId, quiz.lessonId);

  return quiz;
};

// List published quizzes for a lesson.
const getLessonQuizzes = async (userId, lessonId) => {
  await getAccessibleLesson(userId, lessonId);

  return Quiz.findAll({
    where: {
      lessonId,
      isPublished: true,
    },
    attributes: [
      'id',
      'title',
      'description',
      'passingScore',
      'timeLimit',
      'lessonId',
    ],
    order: [['createdAt', 'ASC']],
  });
};

// Get quiz questions without exposing correct answers.
const getQuiz = async (userId, quizId) => {
  const quiz = await getAccessibleQuiz(userId, quizId);

  const questions = await Question.findAll({
    where: { quizId: quiz.id },
    attributes: ['id', 'questionText', 'questionType', 'points', 'order'],
    include: [
      {
        model: Answer,
        as: 'answers',
        attributes: ['id', 'answerText'],
      },
    ],
    order: [['order', 'ASC']],
  });

  return {
    id: quiz.id,
    title: quiz.title,
    description: quiz.description,
    passingScore: quiz.passingScore,
    timeLimit: quiz.timeLimit,
    questions,
  };
};

// Start a quiz and save its start time.
const startQuiz = async (userId, quizId) => {
  const quiz = await getAccessibleQuiz(userId, quizId);

  let existingAttempt = await QuizResult.findOne({
    where: {
      userId,
      quizId,
      completedAt: null,
    },
    order: [['startedAt', 'DESC']],
  });

  if (existingAttempt) {
    const deadline =
      new Date(existingAttempt.startedAt).getTime() +
      quiz.timeLimit * 60 * 1000;

    if (Date.now() <= deadline) {
      return {
        attemptId: existingAttempt.id,
        startedAt: existingAttempt.startedAt,
        timeLimit: quiz.timeLimit,
        message: 'You already have an active attempt.',
      };
    }

    // Close an expired attempt before allowing another attempt.
    existingAttempt.completedAt = new Date();
    await existingAttempt.save();
  }

  const attempt = await QuizResult.create({
    userId,
    quizId,
    score: 0,
    totalPoints: 0,
    passed: false,
    startedAt: new Date(),
    completedAt: null,
  });

  return {
    attemptId: attempt.id,
    startedAt: attempt.startedAt,
    timeLimit: quiz.timeLimit,
    message: 'Quiz started successfully.',
  };
};

// Submit answers and calculate the result on the server.
const submitQuiz = async (userId, quizId, attemptId, submittedAnswers) => {
  const quiz = await getAccessibleQuiz(userId, quizId);

  if (!Array.isArray(submittedAnswers)) {
    throw createError('answers must be an array.', 400);
  }

  if (submittedAnswers.length === 0) {
    throw createError('Please submit at least one answer.', 400);
  }

  const questions = await Question.findAll({
    where: { quizId: quiz.id },
    include: [
      {
        model: Answer,
        as: 'answers',
        attributes: ['id', 'isCorrect'],
      },
    ],
  });

  if (questions.length === 0) {
    throw createError('This quiz does not have any questions.', 400);
  }

  const questionMap = new Map(
    questions.map((question) => [question.id, question])
  );

  const submittedQuestionIds = new Set();

  let earnedPoints = 0;
  const totalPoints = questions.reduce(
    (total, question) => total + question.points,
    0
  );

  for (const item of submittedAnswers) {
    const questionId = Number(item.questionId);
    const answerId = Number(item.answerId);

    if (
      !Number.isInteger(questionId) ||
      !Number.isInteger(answerId)
    ) {
      throw createError('Each answer must contain valid questionId and answerId values.', 400);
    }

    if (submittedQuestionIds.has(questionId)) {
      throw createError('A question cannot be answered more than once.', 400);
    }

    submittedQuestionIds.add(questionId);

    const question = questionMap.get(questionId);

    if (!question) {
      throw createError('An answer refers to a question outside this quiz.', 400);
    }

    const selectedAnswer = question.answers.find(
      (answer) => answer.id === answerId
    );

    if (!selectedAnswer) {
      throw createError('An answer does not belong to its question.', 400);
    }

    if (selectedAnswer.isCorrect) {
      earnedPoints += question.points;
    }
  }

  const percentage = totalPoints > 0
    ? Number(((earnedPoints / totalPoints) * 100).toFixed(2))
    : 0;

  const passed = percentage >= quiz.passingScore;

  const transaction = await sequelize.transaction();

  try {
    const attempt = await QuizResult.findOne({
      where: {
        id: attemptId,
        userId,
        quizId,
        completedAt: null,
      },
      transaction,
      lock: transaction.LOCK.UPDATE,
    });

    if (!attempt) {
      throw createError('Active quiz attempt not found or already submitted.', 404);
    }

    const deadline =
      new Date(attempt.startedAt).getTime() +
      quiz.timeLimit * 60 * 1000;

    if (Date.now() > deadline) {
      throw createError('Your quiz time has expired. Start a new attempt.', 400);
    }

    attempt.score = earnedPoints;
    attempt.totalPoints = totalPoints;
    attempt.passed = passed;
    attempt.completedAt = new Date();

    await attempt.save({ transaction });
    await transaction.commit();

    return {
      attemptId: attempt.id,
      score: earnedPoints,
      totalPoints,
      percentage,
      passingScore: quiz.passingScore,
      passed,
      completedAt: attempt.completedAt,
    };
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

// Get the logged-in student's quiz results.
const getQuizResults = async (userId, quizId) => {
  await getAccessibleQuiz(userId, quizId);

  return QuizResult.findAll({
    where: {
      userId,
      quizId,
    },
    attributes: [
      'id',
      'score',
      'totalPoints',
      'passed',
      'startedAt',
      'completedAt',
      'createdAt',
    ],
    order: [['createdAt', 'DESC']],
  });
};

module.exports = {
  getLessonQuizzes,
  getQuiz,
  startQuiz,
  submitQuiz,
  getQuizResults,
};
