const express = require('express');
const router = express.Router();
const {
  getMyCompany,
  upsertCompany,
  getCompanyById,
} = require('../controllers/companyController');
const { protect, authorize } = require('../middleware/auth');

router.get('/me', protect, authorize('recruiter'), getMyCompany);
router.put('/me', protect, authorize('recruiter'), upsertCompany);
router.get('/:id', getCompanyById);

module.exports = router;
