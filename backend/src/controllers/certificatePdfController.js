
const certificatePdfService = require('../services/certificatePdfService');

const downloadCertificate = async (req, res, next) => {
  try {
    const pdfBuffer = await certificatePdfService.generateCertificatePDF(
      req.params.certificateId,
      req.user.id
    );

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="certificate-${req.params.certificateId}.pdf"`
    );
    res.setHeader('Content-Length', pdfBuffer.length);

    res.status(200).send(pdfBuffer);
  } catch (error) {
    next(error);
  }
};

module.exports = { downloadCertificate };
