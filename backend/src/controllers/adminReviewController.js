
const adminReviewService = require('../services/adminReviewService');

// Get all reviews.
const getAllReviews = async (req, res, next) => {
  try {
    const reviews = await adminReviewService.getAllReviews(
      req.query.status
    );

    res.status(200).json({
      success: true,
      message: 'Reviews retrieved successfully.',
      data: {
        totalReviews: reviews.length,
        reviews,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Approve a review.
const approveReview = async (req, res, next) => {
  try {
    const review = await adminReviewService.approveReview(
      req.params.reviewId
    );

    res.status(200).json({
      success: true,
      message: 'Review approved successfully.',
      data: { review },
    });
  } catch (error) {
    next(error);
  }
};

// Reject a review.
const rejectReview = async (req, res, next) => {
  try {
    const review = await adminReviewService.rejectReview(
      req.params.reviewId
    );

    res.status(200).json({
      success: true,
      message: 'Review rejected successfully.',
      data: { review },
    });
  } catch (error) {
    next(error);
  }
};

// Delete a review.
const deleteReview = async (req, res, next) => {
  try {
    await adminReviewService.deleteReview(req.params.reviewId);

    res.status(200).json({
      success: true,
      message: 'Review deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllReviews,
  approveReview,
  rejectReview,
  deleteReview,
};
