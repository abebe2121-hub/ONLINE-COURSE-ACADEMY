
const reviewService = require('../services/reviewService');

// Create a review.
const createReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;

    const review = await reviewService.createReview(
      req.user.id,
      req.params.courseId,
      rating,
      comment
    );

    res.status(201).json({
      success: true,
      message: 'Course review created successfully.',
      data: { review },
    });
  } catch (error) {
    next(error);
  }
};

// Get course reviews.
const getCourseReviews = async (req, res, next) => {
  try {
    const result = await reviewService.getCourseReviews(
      req.params.courseId
    );

    res.status(200).json({
      success: true,
      message: 'Course reviews retrieved successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

// Update a review.
const updateReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;

    const review = await reviewService.updateReview(
      req.user.id,
      req.params.reviewId,
      rating,
      comment
    );

    res.status(200).json({
      success: true,
      message: 'Review updated successfully.',
      data: { review },
    });
  } catch (error) {
    next(error);
  }
};

// Delete a review.
const deleteReview = async (req, res, next) => {
  try {
    await reviewService.deleteReview(
      req.user.id,
      req.params.reviewId
    );

    res.status(200).json({
      success: true,
      message: 'Review deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createReview,
  getCourseReviews,
  updateReview,
  deleteReview,
};
