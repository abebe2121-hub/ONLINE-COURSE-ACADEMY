
const multer = require('multer');

const storage = multer.memoryStorage();

const allowedMimeTypes = [
  'video/mp4',
  'video/webm',
  'video/quicktime',
  'video/x-matroska',
];

const fileFilter = (req, file, cb) => {
  if (allowedMimeTypes.includes(file.mimetype)) {
    return cb(null, true);
  }

  cb(
    new Error(
      'Invalid video format. Allowed formats: MP4, WebM, MOV and MKV.'
    )
  );
};

const uploadVideo = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 100 * 1024 * 1024,
    files: 1,
  },
});

module.exports = uploadVideo;
