
const { Review, User, Course } = require('../models');

// Get all reviews.
const getAllReviews = async (status) => {
  const where = {};

  if (status === 'approved') {
    where.isApproved = true;
  } else if (status === 'pending') {
    where.isApproved = false;
  }

  return Review.findAll({
    where,
    include: [
      {
        model: User,
        as: 'student',
        attributes: ['id', 'fullName', 'email'],
      },
      {
        model: Course,
        as: 'course',
        attributes: ['id', 'title'],
      },
    ],
    order: [['createdAt', 'DESC']],
  });
};

// Approve a review.
const approveReview = async (reviewId) => {
  const review = await Review.findByPk(reviewId);

  if (!review) {
    const error = new Error('Review not found.');
    error.statusCode = 404;
    throw error;
  }

  await review.update({ isApproved: true });

  return review;
};

// Reject or hide a review.
const rejectReview = async (reviewId) => {
  const review = await Review.findByPk(reviewId);

  if (!review) {
    const error = new Error('Review not found.');
    error.statusCode = 404;
    throw error;
  }

  await review.update({ isApproved: false });

  return review;
};

// Delete a review.
const deleteReview = async (reviewId) => {
  const review = await Review.findByPk(reviewId);

  if (!review) {
    const error = new Error('Review not found.');
    error.statusCode = 404;
    throw error;
  }

  await review.destroy();

  return true;
};

module.exports = {
  getAllReviews,
  approveReview,
  rejectReview,
  deleteReview,
};
