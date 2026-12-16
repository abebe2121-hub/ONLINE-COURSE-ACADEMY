
const { Review, Course, Enrollment, User } = require('../models');

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// Create a course review.
const createReview = async (userId, courseId, rating, comment) => {
  const user = await User.findOne({
    where: {
      id: userId,
      role: 'student',
      isActive: true,
    },
  });

  if (!user) {
    throw createError('Active student account not found.', 403);
  }

  const course = await Course.findOne({
    where: {
      id: courseId,
      status: 'published',
    },
  });

  if (!course) {
    throw createError('Published course not found.', 404);
  }

  const enrollment = await Enrollment.findOne({
    where: {
      userId,
      courseId,
      status: 'completed',
    },
  });

  if (!enrollment) {
    throw createError(
      'You must complete the course before reviewing it.',
      403
    );
  }

  const existingReview = await Review.findOne({
    where: { userId, courseId },
  });

  if (existingReview) {
    throw createError('You have already reviewed this course.', 409);
  }

  return Review.create({
    userId,
    courseId,
    rating,
    comment,
  });
};

// Get approved reviews for a course.
const getCourseReviews = async (courseId) => {
  const course = await Course.findOne({
    where: {
      id: courseId,
      status: 'published',
    },
  });

  if (!course) {
    throw createError('Published course not found.', 404);
  }

  const reviews = await Review.findAll({
    where: {
      courseId,
      isApproved: true,
    },
    attributes: ['id', 'rating', 'comment', 'createdAt'],
    include: [
      {
        model: User,
        as: 'student',
        attributes: ['id', 'fullName'],
      },
    ],
    order: [['createdAt', 'DESC']],
  });

  const totalReviews = reviews.length;

  const averageRating = totalReviews
    ? Number(
        (
          reviews.reduce((total, review) => total + review.rating, 0) /
          totalReviews
        ).toFixed(1)
      )
    : 0;

  return {
    totalReviews,
    averageRating,
    reviews,
  };
};

// Update a student's own review.
const updateReview = async (userId, reviewId, rating, comment) => {
  const review = await Review.findOne({
    where: {
      id: reviewId,
      userId,
    },
  });

  if (!review) {
    throw createError('Review not found.', 404);
  }

  await review.update({ rating, comment });

  return review;
};

// Delete a student's own review.
const deleteReview = async (userId, reviewId) => {
  const review = await Review.findOne({
    where: {
      id: reviewId,
      userId,
    },
  });

  if (!review) {
    throw createError('Review not found.', 404);
  }

  await review.destroy();

  return true;
};

module.exports = {
  createReview,
  getCourseReviews,
  updateReview,
  deleteReview,
};
