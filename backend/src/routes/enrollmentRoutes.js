
const express = require('express');
const router = express.Router();

const enrollmentController = require('../controllers/enrollmentController');
const { protect } = require('../middleware/authMiddleware');

// All enrollment routes require authentication.
router.use(protect);

router.post('/:courseId', enrollmentController.enrollInCourse);
router.get('/my-courses', enrollmentController.getMyCourses);

module.exports = router;
