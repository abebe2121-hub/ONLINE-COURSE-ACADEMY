
const express = require('express');
const router = express.Router();

const publicCourseController = require('../controllers/publicCourseController');

router.get('/', publicCourseController.getAllCourses);
router.get('/:id', publicCourseController.getCourseById);

module.exports = router;
