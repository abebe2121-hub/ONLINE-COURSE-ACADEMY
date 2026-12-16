
const {
  Quiz,
  Question,
  Answer,
  Lesson,
} = require('../models');

const makeError = (message, statusCode = 400) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const getAllQuizzes = async () => {
  return Quiz.findAll({
    include: [
      {
        model: Lesson,
        as: 'lesson',
        attributes: ['id', 'title', 'moduleId'],
      },
      {
        model: Question,
        as: 'questions',
        attributes: ['id', 'questionText', 'questionType', 'points', 'order'],
        include: [
          {
            model: Answer,
            as: 'answers',
            attributes: ['id', 'answerText', 'isCorrect', 'order'],
          },
        ],
      },
    ],
    order: [['id', 'DESC']],
  });
};

const getQuizById = async (id) => {
  const quiz = await Quiz.findByPk(id, {
    include: [
      {
        model: Lesson,
        as: 'lesson',
        attributes: ['id', 'title', 'moduleId'],
      },
      {
        model: Question,
        as: 'questions',
        include: [
          {
            model: Answer,
            as: 'answers',
          },
        ],
      },
    ],
  });

  if (!quiz) {
    throw makeError('Quiz not found.', 404);
  }

  return quiz;
};

const createQuiz = async (data) => {
  const lesson = await Lesson.findByPk(data.lessonId);

  if (!lesson) {
    throw makeError('Lesson not found.', 404);
  }

  if (data.passingScore !== undefined &&
      (data.passingScore < 0 || data.passingScore > 100)) {
    throw makeError('Passing score must be between 0 and 100.');
  }

  return Quiz.create({
    title: data.title,
    description: data.description || null,
    passingScore: data.passingScore ?? 70,
    timeLimit: timeLimit ?? null,
    isPublished: data.isPublished ?? false,
    lessonId: data.lessonId,
  });
};

const updateQuiz = async (id, data) => {
  const quiz = await Quiz.findByPk(id);

  if (!quiz) {
    throw makeError('Quiz not found.', 404);
  }

  const allowedFields = [
    'title',
    'description',
    'passingScore',
    'timeLimit',
    'isPublished',
    'lessonId',
  ];

  const updates = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      updates[field] = data[field];
    }
  }

  if (updates.lessonId !== undefined) {
    const lesson = await Lesson.findByPk(updates.lessonId);

    if (!lesson) {
      throw makeError('Lesson not found.', 404);
    }
  }

  if (updates.passingScore !== undefined &&
      (updates.passingScore < 0 || updates.passingScore > 100)) {
    throw makeError('Passing score must be between 0 and 100.');
  }

  await quiz.update(updates);

  return quiz;
};

const deleteQuiz = async (id) => {
  const quiz = await Quiz.findByPk(id);

  if (!quiz) {
    throw makeError('Quiz not found.', 404);
  }

  const questionCount = await Question.count({
    where: { quizId: id },
  });

  if (questionCount > 0) {
    throw makeError(
      'Delete the quiz questions first before deleting this quiz.'
    );
  }

  await quiz.destroy();

  return true;
};

const addQuestion = async (quizId, data) => {
  const quiz = await Quiz.findByPk(quizId);

  if (!quiz) {
    throw makeError('Quiz not found.', 404);
  }

  if (data.answers && Array.isArray(data.answers)) {
    const correctCount = data.answers.filter(
      (answer) => answer.isCorrect === true
    ).length;

    if (data.questionType !== 'short_answer' && correctCount !== 1) {
      throw makeError(
        'Provide exactly one correct answer for this question.'
      );
    }
  }

  const question = await Question.create({
    questionText: data.questionText,
    questionType: data.questionType || 'multiple_choice',
    points: data.points ?? 1,
    order: data.order ?? 1,
    quizId,
  });

  if (Array.isArray(data.answers) && data.answers.length > 0) {
    await Answer.bulkCreate(
      data.answers.map((answer, index) => ({
        answerText: answer.answerText,
        isCorrect: answer.isCorrect ?? false,
        order: answer.order ?? index + 1,
        questionId: question.id,
      }))
    );
  }

  return Question.findByPk(question.id, {
    include: [{ model: Answer, as: 'answers' }],
  });
};

const updateQuestion = async (questionId, data) => {
  const question = await Question.findByPk(questionId);

  if (!question) {
    throw makeError('Question not found.', 404);
  }

  const allowedFields = [
    'questionText',
    'questionType',
    'points',
    'order',
  ];

  const updates = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      updates[field] = data[field];
    }
  }

  await question.update(updates);

  return question;
};

const deleteQuestion = async (questionId) => {
  const question = await Question.findByPk(questionId);

  if (!question) {
    throw makeError('Question not found.', 404);
  }

  await Answer.destroy({
    where: { questionId },
  });

  await question.destroy();

  return true;
};

module.exports = {
  getAllQuizzes,
  getQuizById,
  createQuiz,
  updateQuiz,
  deleteQuiz,
  addQuestion,
  updateQuestion,
  deleteQuestion,
};
