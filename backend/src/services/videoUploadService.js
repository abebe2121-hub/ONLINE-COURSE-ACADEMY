
const cloudinary = require('../config/cloudinary');
const { isIP } = require('net');

// Upload a video received from the computer.
const uploadVideoToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    if (!Buffer.isBuffer(fileBuffer) || fileBuffer.length === 0) {
      return reject(new Error('A valid video file is required.'));
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      {
        resource_type: 'video',
        folder: 'online-course-academy/videos',
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        if (!result) {
          return reject(new Error('Cloudinary upload failed.'));
        }

        resolve({
          videoUrl: result.secure_url,
          videoPublicId: result.public_id,
          durationSeconds: Math.round(result.duration || 0),
        });
      }
    );

    uploadStream.end(fileBuffer);
  });
};

// Validate an online video URL.
const validateVideoUrl = (videoUrl) => {
  if (typeof videoUrl !== 'string' || !videoUrl.trim()) {
    throw new Error('Please provide a video URL.');
  }

  let parsedUrl;

  try {
    parsedUrl = new URL(videoUrl.trim());
  } catch {
    throw new Error('Please provide a valid video URL.');
  }

  const hostname = parsedUrl.hostname.toLowerCase();

  if (
    parsedUrl.protocol !== 'https:' ||
    parsedUrl.username ||
    parsedUrl.password ||
    (parsedUrl.port && parsedUrl.port !== '443') ||
    isIP(hostname) ||
    hostname === 'localhost' ||
    hostname.endsWith('.localhost') ||
    hostname.endsWith('.local') ||
    hostname.endsWith('.internal') ||
    hostname.endsWith('.test')
  ) {
    throw new Error('Please provide a public HTTPS video URL.');
  }

  return parsedUrl.toString();
};

// Ask Cloudinary to fetch the video directly from the internet.
const uploadVideoFromUrlToCloudinary = async (videoUrl) => {
  const validUrl = validateVideoUrl(videoUrl);

  const result = await cloudinary.uploader.upload(validUrl, {
    resource_type: 'video',
    folder: 'online-course-academy/videos',
  });

  return {
    videoUrl: result.secure_url,
    videoPublicId: result.public_id,
    durationSeconds: Math.round(result.duration || 0),
  };
};

// Delete a video from Cloudinary.
const deleteVideoFromCloudinary = async (publicId) => {
  if (!publicId) {
    return null;
  }

  return cloudinary.uploader.destroy(publicId, {
    resource_type: 'video',
  });
};

module.exports = {
  uploadVideoToCloudinary,
  uploadVideoFromUrlToCloudinary,
  deleteVideoFromCloudinary,
};
