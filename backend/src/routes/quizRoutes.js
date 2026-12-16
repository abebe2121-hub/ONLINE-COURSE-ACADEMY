
const express = require('express');
const router = express.Router();

const quizController = require('../controllers/quizController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

router.use(protect, adminOnly);

router.get('/', quizController.getAllQuizzes);
router.get('/:id', quizController.getQuizById);
router.post('/', quizController.createQuiz);
router.put('/:id', quizController.updateQuiz);
router.delete('/:id', quizController.deleteQuiz);

router.post('/:id/questions', quizController.addQuestion);
router.put('/questions/:questionId', quizController.updateQuestion);
router.delete('/questions/:questionId', quizController.deleteQuestion);

module.exports = router;
