
const { randomUUID } = require('crypto');

const {
  User,
  Course,
  Enrollment,
  Certificate,
} = require('../models');

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// Issue a certificate after course completion.
const issueCertificate = async (userId, courseId) => {
  const student = await User.findOne({
    where: {
      id: userId,
      role: 'student',
      isActive: true,
    },
    attributes: ['id', 'fullName', 'email'],
  });

  if (!student) {
    throw createError('Active student account not found.', 403);
  }

  const course = await Course.findOne({
    where: {
      id: courseId,
      status: 'published',
    },
    attributes: ['id', 'title'],
  });

  if (!course) {
    throw createError('Published course not found.', 404);
  }

  const enrollment = await Enrollment.findOne({
    where: {
      userId,
      courseId,
      status: 'completed',
    },
  });

  if (!enrollment) {
    throw createError(
      'You must complete the course before receiving a certificate.',
      403
    );
  }

  const existingCertificate = await Certificate.findOne({
    where: { userId, courseId },
  });

  if (existingCertificate) {
    return {
      certificate: existingCertificate,
      alreadyIssued: true,
    };
  }

  const certificateNumber = `OCA-${Date.now()}-${randomUUID()
    .replace(/-/g, '')
    .slice(0, 12)
    .toUpperCase()}`;

  try {
    const certificate = await Certificate.create({
      userId,
      courseId,
      certificateNumber,
      certificateUrl: null,
      issuedAt: new Date(),
    });

    return {
      certificate,
      alreadyIssued: false,
    };
  } catch (error) {
    // If two requests issue at nearly the same time, reuse the existing record.
    if (error.name === 'SequelizeUniqueConstraintError') {
      const existing = await Certificate.findOne({
        where: { userId, courseId },
      });

      if (existing) {
        return {
          certificate: existing,
          alreadyIssued: true,
        };
      }
    }

    throw error;
  }
};

// List the logged-in student's certificates.
const getMyCertificates = async (userId) => {
  return Certificate.findAll({
    where: { userId },
    include: [
      {
        model: Course,
        as: 'course',
        attributes: ['id', 'title', 'slug', 'thumbnail'],
      },
    ],
    order: [['issuedAt', 'DESC']],
  });
};

// View one certificate belonging to the logged-in student.
const getMyCertificateById = async (userId, certificateId) => {
  const certificate = await Certificate.findOne({
    where: {
      id: certificateId,
      userId,
    },
    include: [
      {
        model: Course,
        as: 'course',
        attributes: ['id', 'title', 'slug'],
      },
      {
        model: User,
        as: 'student',
        attributes: ['id', 'fullName'],
      },
    ],
  });

  if (!certificate) {
    throw createError('Certificate not found.', 404);
  }

  return certificate;
};

module.exports = {
  issueCertificate,
  getMyCertificates,
  getMyCertificateById,
};
