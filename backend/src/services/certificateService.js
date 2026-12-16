
const crypto = require('crypto');

const {
  Certificate,
  User,
  Course,
} = require('../models');

const makeError = (message, statusCode = 400) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const getAllCertificates = async () => {
  return Certificate.findAll({
    include: [
      {
        model: User,
        as: 'student',
        attributes: ['id', 'fullName', 'email'],
      },
      {
        model: Course,
        as: 'course',
        attributes: ['id', 'title'],
      },
    ],
    order: [['issuedAt', 'DESC']],
  });
};

const getCertificateById = async (id) => {
  const certificate = await Certificate.findByPk(id, {
    include: [
      {
        model: User,
        as: 'student',
        attributes: ['id', 'fullName', 'email'],
      },
      {
        model: Course,
        as: 'course',
        attributes: ['id', 'title'],
      },
    ],
  });

  if (!certificate) {
    throw makeError('Certificate not found.', 404);
  }

  return certificate;
};

const createCertificate = async (data) => {
  const student = await User.findByPk(data.userId);

  if (!student || student.role !== 'student') {
    throw makeError('Valid student account not found.', 404);
  }

  const course = await Course.findByPk(data.courseId);

  if (!course) {
    throw makeError('Course not found.', 404);
  }

  const certificateNumber =
    data.certificateNumber ||
    `OCA-${Date.now()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

  return Certificate.create({
    userId: data.userId,
    courseId: data.courseId,
    certificateNumber,
    certificateUrl: data.certificateUrl || null,
    issuedAt: data.issuedAt || new Date(),
  });
};

const deleteCertificate = async (id) => {
  const certificate = await Certificate.findByPk(id);

  if (!certificate) {
    throw makeError('Certificate not found.', 404);
  }

  await certificate.destroy();

  return true;
};

module.exports = {
  getAllCertificates,
  getCertificateById,
  createCertificate,
  deleteCertificate,
};
