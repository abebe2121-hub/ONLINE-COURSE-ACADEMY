
const express = require('express');
const router = express.Router();

const certificateController =
  require('../controllers/certificateController');

const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

router.use(protect, adminOnly);

router.get('/', certificateController.getAllCertificates);
router.get('/:id', certificateController.getCertificateById);
router.post('/', certificateController.createCertificate);
router.delete('/:id', certificateController.deleteCertificate);

module.exports = router;
