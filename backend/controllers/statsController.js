const Job = require('../models/Job');
const Company = require('../models/Company');
const User = require('../models/User');
const Application = require('../models/Application');

// @desc    Get real database statistics for the homepage
// @route   GET /api/stats/public
// @access  Public
exports.getPublicStats = async (req, res, next) => {
  try {
    const [
      activeJobs,
      totalJobs,
      totalCompanies,
      totalCandidates,
      totalApplications,
      categoryCounts,
    ] = await Promise.all([
      Job.countDocuments({ status: 'Active' }),
      Job.countDocuments(),
      Company.countDocuments(),
      User.countDocuments({ role: 'candidate' }),
      Application.countDocuments(),
      Job.aggregate([
        { $match: { status: 'Active' } },
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
    ]);

    res.status(200).json({
      success: true,
      stats: {
        activeJobs,
        totalJobs,
        totalCompanies,
        totalCandidates,
        totalApplications,
      },
      categories: categoryCounts.map((c) => ({
        name: c._id,
        count: c.count,
      })),
    });
  } catch (error) {
    next(error);
  }
};
