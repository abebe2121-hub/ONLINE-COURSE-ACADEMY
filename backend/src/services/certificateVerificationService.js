
const { Certificate, User, Course } = require('../models');

const verifyCertificate = async (certificateNumber) => {
  const certificate = await Certificate.findOne({
    where: { certificateNumber },
    include: [
      {
        model: User,
        as: 'student',
        attributes: ['fullName'],
      },
      {
        model: Course,
        as: 'course',
        attributes: ['title'],
      },
    ],
  });

  if (!certificate) {
    return null;
  }

  return {
    certificateNumber: certificate.certificateNumber,
    studentName: certificate.student.fullName,
    courseName: certificate.course.title,
    issuedAt: certificate.issuedAt,
    valid: true,
  };
};

module.exports = { verifyCertificate };
