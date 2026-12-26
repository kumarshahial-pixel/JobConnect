const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadsDir = path.join(__dirname, '..', 'uploads', 'resumes');

// Ensure upload directory exists
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

/**
 * Extensible storage provider abstraction.
 * Currently uses local disk storage; can be swapped with S3/GCS adapter.
 */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeBase = path
      .basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 40);
    const uniqueSuffix = `${req.user._id}_${Date.now()}`;
    cb(null, `resume_${uniqueSuffix}_${safeBase}${ext}`);
  },
});

const ALLOWED_MIMETYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.doc', '.docx']);

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (ALLOWED_MIMETYPES.has(file.mimetype) && ALLOWED_EXTENSIONS.has(ext)) {
    cb(null, true);
  } else {
    const err = new Error('Only PDF, DOC, and DOCX resume files are allowed.');
    err.statusCode = 400;
    cb(err, false);
  }
};

const maxFileSize = Number(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024; // 5MB default

const uploadResume = multer({
  storage,
  fileFilter,
  limits: { fileSize: maxFileSize },
});

/**
 * Helper to remove an old resume file safely from local disk.
 */
const removeLocalResume = (filePath) => {
  if (!filePath) return;
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (err) {
    console.error('Failed to remove old resume:', err.message);
  }
};

module.exports = {
  uploadResume,
  removeLocalResume,
  uploadsDir,
};
