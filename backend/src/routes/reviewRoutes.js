
const express = require('express');
const router = express.Router();

const reviewController = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

// Public: View course reviews.
router.get('/courses/:courseId', reviewController.getCourseReviews);

// Protected: Student review management.
router.post(
  '/courses/:courseId',
  protect,
  reviewController.createReview
);

router.put(
  '/:reviewId',
  protect,
  reviewController.updateReview
);

router.delete(
  '/:reviewId',
  protect,
  reviewController.deleteReview
);

module.exports = router;
