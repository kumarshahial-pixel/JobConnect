const express = require('express');
const router = express.Router();
const {
  applyForJob,
  getMyApplications,
  checkApplicationStatus,
  withdrawApplication,
  getJobApplicants,
  getAllRecruiterApplicants,
  updateApplicationStatus,
  downloadApplicantResume,
} = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

// Candidate routes
router.get('/my-applications', authorize('candidate'), getMyApplications);
router.get('/check/:jobId', authorize('candidate'), checkApplicationStatus);
router.post('/:jobId', authorize('candidate'), applyForJob);
router.delete('/:id', authorize('candidate'), withdrawApplication);

// Recruiter & Admin routes
router.get('/recruiter/all', authorize('recruiter'), getAllRecruiterApplicants);
router.get('/job/:jobId', authorize('recruiter', 'admin'), getJobApplicants);
router.patch('/:id/status', authorize('recruiter', 'admin'), updateApplicationStatus);

// Protected resume download (Recruiter owner, Candidate owner, or Admin)
router.get('/:id/resume', downloadApplicantResume);

module.exports = router;
