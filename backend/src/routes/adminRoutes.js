
const express = require('express');
const router = express.Router();

const adminController = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

// Every route requires login and admin permission.
router.use(protect, adminOnly);

// Dashboard statistics
router.get('/dashboard', adminController.getDashboardStats);

// Student management
router.get('/students', adminController.getAllStudents);
router.get('/students/:id', adminController.getStudentById);
router.patch('/students/:id/status', adminController.updateStudentStatus);

module.exports = router;
