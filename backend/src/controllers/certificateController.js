
const certificateService = require('../services/certificateService');

const getAllCertificates = async (req, res, next) => {
  try {
    const certificates =
      await certificateService.getAllCertificates();

    res.status(200).json({
      success: true,
      count: certificates.length,
      data: certificates,
    });
  } catch (error) {
    next(error);
  }
};

const getCertificateById = async (req, res, next) => {
  try {
    const certificate =
      await certificateService.getCertificateById(req.params.id);

    res.status(200).json({
      success: true,
      data: certificate,
    });
  } catch (error) {
    next(error);
  }
};

const createCertificate = async (req, res, next) => {
  try {
    const certificate =
      await certificateService.createCertificate(req.body);

    res.status(201).json({
      success: true,
      message: 'Certificate created successfully.',
      data: certificate,
    });
  } catch (error) {
    next(error);
  }
};

const deleteCertificate = async (req, res, next) => {
  try {
    await certificateService.deleteCertificate(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Certificate deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllCertificates,
  getCertificateById,
  createCertificate,
  deleteCertificate,
};
