
const express = require('express');
const router = express.Router();

const instructorController = require('../controllers/instructorController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

router.use(protect, adminOnly);

router.get('/', instructorController.getAllInstructors);
router.get('/:id', instructorController.getInstructorById);
router.post('/', instructorController.createInstructor);
router.put('/:id', instructorController.updateInstructor);
router.patch('/:id/status', instructorController.updateInstructorStatus);
router.delete('/:id', instructorController.deleteInstructor);

module.exports = router;
