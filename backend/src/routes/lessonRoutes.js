
const express = require('express');
const router = express.Router();

const lessonController = require('../controllers/lessonController');

const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

const uploadVideo = require('../middleware/videoUpload');

// Protect all lesson administration routes.
router.use(protect, adminOnly);

// Get lessons.
router.get('/', lessonController.getAllLessons);
router.get('/:id', lessonController.getLessonById);

// Create lesson.
router.post('/', lessonController.createLesson);

// Upload video from computer.
router.post(
  '/:id/video',
  uploadVideo.single('video'),
  lessonController.uploadLessonVideo
);

// Upload video directly from online URL.
router.post(
  '/:id/video-from-url',
  lessonController.uploadLessonVideoFromUrl
);

// Update and delete lessons.
router.put('/:id', lessonController.updateLesson);
router.delete('/:id', lessonController.deleteLesson);

module.exports = router;
