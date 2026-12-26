const express = require('express');
const router = express.Router();
const {
  updateProfile,
  uploadCandidateResume,
  downloadMyResume,
  getCandidateStats,
} = require('../controllers/candidateController');
const { protect, authorize } = require('../middleware/auth');
const { uploadResume } = require('../middleware/upload');

router.use(protect, authorize('candidate'));

router.put('/profile', updateProfile);
router.post('/resume', uploadResume.single('resume'), uploadCandidateResume);
router.get('/resume/download', downloadMyResume);
router.get('/stats', getCandidateStats);

module.exports = router;
