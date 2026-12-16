
const PDFDocument = require('pdfkit');
const { Course, User, Certificate } = require('../models');

const generateCertificatePDF = async (certificateId, userId) => {
  const certificate = await Certificate.findOne({
    where: {
      id: certificateId,
      userId,
    },
    include: [
      {
        model: Course,
        as: 'course',
        attributes: ['id', 'title'],
      },
      {
        model: User,
        as: 'student',
        attributes: ['id', 'fullName'],
      },
    ],
  });

  if (!certificate) {
    const error = new Error('Certificate not found.');
    error.statusCode = 404;
    throw error;
  }

  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        size: 'A4',
        layout: 'landscape',
        margins: { top: 50, bottom: 50, left: 60, right: 60 },
      });

      const chunks = [];

      doc.on('data', (chunk) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      doc.rect(20, 20, 802, 555)
        .lineWidth(4)
        .stroke('#183153');

      doc.rect(32, 32, 778, 531)
        .lineWidth(1)
        .stroke('#c49a45');

      doc.moveDown(2);

      doc.fontSize(18)
        .fillColor('#183153')
        .text('ONLINE COURSE ACADEMY', { align: 'center' });

      doc.moveDown(1.5);

      doc.fontSize(36)
        .fillColor('#c49a45')
        .text('CERTIFICATE OF COMPLETION', { align: 'center' });

      doc.moveDown(1.5);

      doc.fontSize(16)
        .fillColor('#333333')
        .text('This certificate is proudly presented to', {
          align: 'center',
        });

      doc.moveDown(0.7);

      doc.fontSize(30)
        .fillColor('#183153')
        .text(certificate.student.fullName, { align: 'center' });

      doc.moveDown(1);

      doc.fontSize(16)
        .fillColor('#333333')
        .text('For successfully completing the course', {
          align: 'center',
        });

      doc.moveDown(0.7);

      doc.fontSize(24)
        .fillColor('#183153')
        .text(certificate.course.title, { align: 'center' });

      doc.moveDown(2);

      doc.fontSize(11)
        .fillColor('#555555')
        .text(
          `Certificate Number: ${certificate.certificateNumber}`,
          { align: 'center' }
        );

      doc.moveDown(0.5);

      doc.text(
        `Issued: ${new Date(certificate.issuedAt).toLocaleDateString()}`,
        { align: 'center' }
      );

      doc.moveDown(3);

      doc.fontSize(12)
        .fillColor('#183153')
        .text('Online Course Academy', { align: 'center' });

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
};

module.exports = { generateCertificatePDF };
