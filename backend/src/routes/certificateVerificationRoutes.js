
const express = require('express');
const router = express.Router();

const controller = require('../controllers/certificateVerificationController');

router.get('/:certificateNumber', controller.verifyCertificate);

module.exports = router;
