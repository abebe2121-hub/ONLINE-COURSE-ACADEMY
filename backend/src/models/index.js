
const sequelize = require('../config/database');

// Import all models
const User = require('./User');
const Category = require('./Category');
const Course = require('./Course');
const Module = require('./Module');
const Lesson = require('./Lesson');
const Enrollment = require('./Enrollment');
const LessonProgress = require('./LessonProgress');
const Quiz = require('./Quiz');
const Question = require('./Question');
const Answer = require('./Answer');
const QuizResult = require('./QuizResult');
const Certificate = require('./Certificate');
const Review = require('./Review');

// User and instructor courses
User.hasMany(Course, {
  foreignKey: 'instructorId',
  as: 'instructedCourses',
});

Course.belongsTo(User, {
  foreignKey: 'instructorId',
  as: 'instructor',
});

// Category and courses
Category.hasMany(Course, {
  foreignKey: 'categoryId',
  as: 'courses',
});

Course.belongsTo(Category, {
  foreignKey: 'categoryId',
  as: 'category',
});

// Course and modules
Course.hasMany(Module, {
  foreignKey: 'courseId',
  as: 'modules',
  onDelete: 'CASCADE',
});

Module.belongsTo(Course, {
  foreignKey: 'courseId',
  as: 'course',
});

// Module and lessons
Module.hasMany(Lesson, {
  foreignKey: 'moduleId',
  as: 'lessons',
  onDelete: 'CASCADE',
});

Lesson.belongsTo(Module, {
  foreignKey: 'moduleId',
  as: 'module',
});

// User and enrollments
User.hasMany(Enrollment, {
  foreignKey: 'userId',
  as: 'enrollments',
});

Enrollment.belongsTo(User, {
  foreignKey: 'userId',
  as: 'student',
});

Course.hasMany(Enrollment, {
  foreignKey: 'courseId',
  as: 'enrollments',
});

Enrollment.belongsTo(Course, {
  foreignKey: 'courseId',
  as: 'course',
});

// User and lesson progress
User.hasMany(LessonProgress, {
  foreignKey: 'userId',
  as: 'lessonProgress',
});

LessonProgress.belongsTo(User, {
  foreignKey: 'userId',
  as: 'student',
});

Lesson.hasMany(LessonProgress, {
  foreignKey: 'lessonId',
  as: 'progressRecords',
});

LessonProgress.belongsTo(Lesson, {
  foreignKey: 'lessonId',
  as: 'lesson',
});

// Lesson and quizzes
Lesson.hasMany(Quiz, {
  foreignKey: 'lessonId',
  as: 'quizzes',
});

Quiz.belongsTo(Lesson, {
  foreignKey: 'lessonId',
  as: 'lesson',
});

// Quiz and questions
Quiz.hasMany(Question, {
  foreignKey: 'quizId',
  as: 'questions',
});

Question.belongsTo(Quiz, {
  foreignKey: 'quizId',
  as: 'quiz',
});

// Question and answers
Question.hasMany(Answer, {
  foreignKey: 'questionId',
  as: 'answers',
});

Answer.belongsTo(Question, {
  foreignKey: 'questionId',
  as: 'question',
});

// User and quiz results
User.hasMany(QuizResult, {
  foreignKey: 'userId',
  as: 'quizResults',
});

QuizResult.belongsTo(User, {
  foreignKey: 'userId',
  as: 'student',
});

Quiz.hasMany(QuizResult, {
  foreignKey: 'quizId',
  as: 'results',
});

QuizResult.belongsTo(Quiz, {
  foreignKey: 'quizId',
  as: 'quiz',
});

// User and certificates
User.hasMany(Certificate, {
  foreignKey: 'userId',
  as: 'certificates',
});

Certificate.belongsTo(User, {
  foreignKey: 'userId',
  as: 'student',
});

// Course and certificates
Course.hasMany(Certificate, {
  foreignKey: 'courseId',
  as: 'certificates',
});

Certificate.belongsTo(Course, {
  foreignKey: 'courseId',
  as: 'course',
});
// User and Review associations
User.hasMany(Review, {
  foreignKey: 'userId',
  as: 'reviews',
});

Review.belongsTo(User, {
  foreignKey: 'userId',
  as: 'student',
});

// Course and Review associations
Course.hasMany(Review, {
  foreignKey: 'courseId',
  as: 'reviews',
});

Review.belongsTo(Course, {
  foreignKey: 'courseId',
  as: 'course',
});
module.exports = {
  sequelize,
  User,
  Category,
  Course,
  Module,
  Lesson,
  Enrollment,
  LessonProgress,
  Quiz,
  Question,
  Answer,
  QuizResult,
  Certificate,
    Review,
};
