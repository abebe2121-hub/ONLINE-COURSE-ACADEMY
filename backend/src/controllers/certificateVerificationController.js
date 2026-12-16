
const verificationService = require('../services/certificateVerificationService');

const verifyCertificate = async (req, res, next) => {
  try {
    const certificate = await verificationService.verifyCertificate(
      req.params.certificateNumber
    );

    if (!certificate) {
      return res.status(404).json({
        success: false,
        message: 'Certificate not found or invalid.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Certificate verified successfully.',
      data: { certificate },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { verifyCertificate };
