
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { rateLimit } = require('express-rate-limit');

// Routes
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const adminRoutes = require('./routes/adminRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const courseRoutes = require('./routes/courseRoutes');
const instructorRoutes = require('./routes/instructorRoutes');
const moduleRoutes = require('./routes/moduleRoutes');
const lessonRoutes = require('./routes/lessonRoutes');
const quizRoutes = require('./routes/quizRoutes');
const certificateRoutes = require('./routes/certificateRoutes');
const publicCourseRoutes = require('./routes/publicCourseRoutes');
const enrollmentRoutes = require('./routes/enrollmentRoutes');
const certificateVerificationRoutes = require('./routes/certificateVerificationRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const adminReviewRoutes = require('./routes/adminReviewRoutes');

const app = express();

// ==========================================
// SECURITY
// ==========================================
app.use(helmet());
app.use(cors());

// ==========================================
// REQUEST LOGGING
// ==========================================
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// ==========================================
// BODY PARSING
// ==========================================
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ==========================================
// RATE LIMITING
// ==========================================
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please try again later.',
  },
});

app.use('/api', apiLimiter);

// ==========================================
// AUTHENTICATION AND STUDENT ROUTES
// ==========================================
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);

// ==========================================
// ADMIN ROUTES
// ==========================================
app.use('/api/admin', adminRoutes);
app.use('/api/admin/categories', categoryRoutes);
app.use('/api/admin/courses', courseRoutes);
app.use('/api/admin/instructors', instructorRoutes);
app.use('/api/admin/modules', moduleRoutes);

// ==========================================
// LESSON ROUTES
// ==========================================
app.use('/api/admin/lessons', lessonRoutes);

// Also expose protected lesson routes at /api/lessons
app.use('/api/lessons', lessonRoutes);

// ==========================================
// OTHER ADMIN ROUTES
// ==========================================
app.use('/api/admin/quizzes', quizRoutes);
app.use('/api/admin/certificates', certificateRoutes);
app.use('/api/admin/reviews', adminReviewRoutes);

// ==========================================
// PUBLIC AND STUDENT ROUTES
// ==========================================
app.use('/api/courses', publicCourseRoutes);
app.use('/api/enrollments', enrollmentRoutes);
app.use('/api/certificates/verify', certificateVerificationRoutes);
app.use('/api/reviews', reviewRoutes);

// ==========================================
// WELCOME ROUTE
// ==========================================
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Online Course Academy API',
  });
});

// ==========================================
// HEALTH CHECK
// ==========================================
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Online Course Academy API is running',
  });
});

// ==========================================
// 404 HANDLER
// ==========================================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found',
  });
});

// ==========================================
// GLOBAL ERROR HANDLER
// ==========================================
app.use((err, req, res, next) => {
  console.error('\n========== API ERROR ==========');
  console.error('Request:', req.method, req.originalUrl);
  console.error('Error name:', err.name);
  console.error('Error message:', err.message);
  console.error('Error details:', err.error || err);
  console.error('Stack:', err.stack);
  console.error('================================\n');

  let statusCode = err.statusCode || err.status || 500;

  // Handle video upload errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    statusCode = 413;
  } else if (err.name === 'MulterError') {
    statusCode = 400;
  }

  const isProduction = process.env.NODE_ENV === 'production';

  res.status(statusCode).json({
    success: false,
    message:
      isProduction && statusCode >= 500
        ? 'Internal server error'
        : err.message || 'Something went wrong.',
  });
});

module.exports = app;
