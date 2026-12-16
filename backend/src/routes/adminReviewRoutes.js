
const express = require('express');
const router = express.Router();

const adminReviewController = require('../controllers/adminReviewController');

const { protect, authorize } = require('../middleware/authMiddleware');

// All routes require an authenticated admin.
router.use(protect, authorize('admin'));

// View all reviews.
router.get('/', adminReviewController.getAllReviews);

// Approve a review.
router.patch('/:reviewId/approve', adminReviewController.approveReview);

// Reject a review.
router.patch('/:reviewId/reject', adminReviewController.rejectReview);

// Delete a review.
router.delete('/:reviewId', adminReviewController.deleteReview);

module.exports = router;
