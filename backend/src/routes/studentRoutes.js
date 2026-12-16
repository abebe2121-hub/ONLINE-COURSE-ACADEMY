
const express = require('express');
const router = express.Router();

const studentController = require('../controllers/studentController');
const learningController = require('../controllers/learningController');
const studentQuizController = require('../controllers/studentQuizController');
const studentCertificateController = require('../controllers/studentCertificateController');
const certificatePdfController = require('../controllers/certificatePdfController');

const { protect } = require('../middleware/authMiddleware');

router.use(protect);

// Profile and dashboard
router.get('/profile', studentController.getProfile);
router.put('/profile', studentController.updateProfile);
router.get('/dashboard', studentController.getDashboard);

// Course learning
router.get(
  '/courses/:courseId/content',
  learningController.getCourseContent
);

router.get(
  '/lessons/:lessonId',
  learningController.getLesson
);

router.patch(
  '/lessons/:lessonId/progress',
  learningController.updateLessonProgress
);

// Student quizzes
router.get(
  '/lessons/:lessonId/quizzes',
  studentQuizController.getLessonQuizzes
);

router.get(
  '/quizzes/:quizId',
  studentQuizController.getQuiz
);

router.post(
  '/quizzes/:quizId/start',
  studentQuizController.startQuiz
);

router.post(
  '/quizzes/:quizId/submit',
  studentQuizController.submitQuiz
);

router.get(
  '/quizzes/:quizId/results',
  studentQuizController.getQuizResults
);

// Student certificates
router.get(
  '/certificates',
  studentCertificateController.getMyCertificates
);

router.get(
  '/certificates/:certificateId',
  studentCertificateController.getMyCertificateById
);

router.post(
  '/courses/:courseId/certificate',
  studentCertificateController.issueCertificate
);
router.get(
  '/certificates/:certificateId/download',
  studentCertificateController.downloadCertificate
);
router.get(
  '/certificates/:certificateId/download',
  certificatePdfController.downloadCertificate
);

module.exports = router;
