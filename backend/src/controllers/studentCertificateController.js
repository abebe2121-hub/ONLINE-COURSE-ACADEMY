
const PDFDocument = require('pdfkit');
const certificateService = require('../services/studentCertificateService');

const issueCertificate = async (req, res, next) => {
  try {
    const result = await certificateService.issueCertificate(
      req.user.id,
      req.params.courseId
    );

    res.status(result.alreadyIssued ? 200 : 201).json({
      success: true,
      message: result.alreadyIssued
        ? 'You already have a certificate for this course.'
        : 'Course certificate issued successfully.',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getMyCertificates = async (req, res, next) => {
  try {
    const certificates = await certificateService.getMyCertificates(
      req.user.id
    );

    res.status(200).json({
      success: true,
      message: 'Your certificates retrieved successfully.',
      data: {
        totalCertificates: certificates.length,
        certificates,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getMyCertificateById = async (req, res, next) => {
  try {
    const certificate = await certificateService.getMyCertificateById(
      req.user.id,
      req.params.certificateId
    );

    res.status(200).json({
      success: true,
      message: 'Certificate retrieved successfully.',
      data: { certificate },
    });
  } catch (error) {
    next(error);
  }
};

// Download a student's certificate as a PDF.
const downloadCertificate = async (req, res, next) => {
  try {
    const certificate = await certificateService.getMyCertificateById(
      req.user.id,
      req.params.certificateId
    );

    const doc = new PDFDocument({
      size: 'A4',
      layout: 'landscape',
      margin: 50,
    });

    const filename = `certificate-${certificate.certificateNumber}.pdf`;

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${filename}"`
    );

    doc.on('error', (error) => {
      if (!res.headersSent) {
        next(error);
      } else {
        res.destroy(error);
      }
    });

    doc.pipe(res);

    // Certificate border
    doc
      .lineWidth(4)
      .strokeColor('#1e3a8a')
      .rect(30, 30, 782, 535)
      .stroke();

    doc
      .lineWidth(1)
      .strokeColor('#c9a227')
      .rect(42, 42, 758, 511)
      .stroke();

    // Academy name
    doc
      .fillColor('#1e3a8a')
      .font('Helvetica-Bold')
      .fontSize(20)
      .text('ONLINE COURSE ACADEMY', 60, 100, {
        align: 'center',
      });

    // Certificate heading
    doc
      .fillColor('#111827')
      .fontSize(34)
      .text('CERTIFICATE OF COMPLETION', 60, 165, {
        align: 'center',
      });

    doc
      .fillColor('#555555')
      .font('Helvetica')
      .fontSize(16)
      .text('This certificate is proudly presented to', 60, 235, {
        align: 'center',
      });

    // Student name
    doc
      .fillColor('#1e3a8a')
      .font('Helvetica-Bold')
      .fontSize(30)
      .text(certificate.student.fullName, 60, 275, {
        align: 'center',
      });

    doc
      .fillColor('#555555')
      .font('Helvetica')
      .fontSize(16)
      .text('For successfully completing the course', 60, 330, {
        align: 'center',
      });

    // Course title
    doc
      .fillColor('#111827')
      .font('Helvetica-Bold')
      .fontSize(23)
      .text(certificate.course.title, 60, 365, {
        align: 'center',
      });

    // Certificate information
    const issueDate = new Date(
      certificate.issuedAt || certificate.createdAt
    ).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });

    doc
      .fillColor('#555555')
      .font('Helvetica')
      .fontSize(11)
      .text(`Certificate Number: ${certificate.certificateNumber}`, 60, 455, {
        align: 'center',
      });

    doc.text(`Issue Date: ${issueDate}`, 60, 475, {
      align: 'center',
    });

    doc
      .fillColor('#1e3a8a')
      .font('Helvetica-Bold')
      .fontSize(12)
      .text('ONLINE COURSE ACADEMY', 60, 515, {
        align: 'center',
      });

    doc.end();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  issueCertificate,
  getMyCertificates,
  getMyCertificateById,
  downloadCertificate,
};
