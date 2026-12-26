const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');
const Company = require('../models/Company');

// @desc    Get admin platform overview, stats, and chart analytics
// @route   GET /api/admin/dashboard
// @access  Private (Admin)
exports.getAdminDashboard = async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalCandidates,
      totalRecruiters,
      totalCompanies,
      totalJobs,
      activeJobs,
      closedJobs,
      totalApplications,
      jobsByCategoryAgg,
      applicationsByStatusAgg,
      jobsByTypeAgg,
      recentUsers,
      recentJobs,
    ] = await Promise.all([
      User.countDocuments({ role: { $ne: 'admin' } }),
      User.countDocuments({ role: 'candidate' }),
      User.countDocuments({ role: 'recruiter' }),
      Company.countDocuments(),
      Job.countDocuments(),
      Job.countDocuments({ status: 'Active' }),
      Job.countDocuments({ status: 'Closed' }),
      Application.countDocuments(),
      Job.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 8 },
      ]),
      Application.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
      Job.aggregate([
        { $group: { _id: '$jobType', count: { $sum: 1 } } },
      ]),
      User.find({ role: { $ne: 'admin' } })
        .select('-password')
        .sort({ createdAt: -1 })
        .limit(6),
      Job.find()
        .populate('recruiter', 'name email')
        .sort({ createdAt: -1 })
        .limit(6),
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalCandidates,
        totalRecruiters,
        totalCompanies,
        totalJobs,
        activeJobs,
        closedJobs,
        totalApplications,
      },
      charts: {
        jobsByCategory: jobsByCategoryAgg.map((item) => ({
          name: item._id,
          count: item.count,
        })),
        applicationsByStatus: applicationsByStatusAgg.map((item) => ({
          name: item._id,
          value: item.count,
        })),
        jobsByType: jobsByTypeAgg.map((item) => ({
          name: item._id,
          count: item.count,
        })),
      },
      recentUsers,
      recentJobs,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all users (candidates & recruiters)
// @route   GET /api/admin/users
// @access  Private (Admin)
exports.getAllUsers = async (req, res, next) => {
  try {
    const { role = 'All', search = '' } = req.query;
    const query = { role: { $ne: 'admin' } };

    if (role !== 'All') {
      query.role = role;
    }

    if (search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [{ name: regex }, { email: regex }, { location: regex }];
    }

    const users = await User.find(query)
      .select('-password')
      .populate('company', 'name location industry')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      users,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle user active status
// @route   PATCH /api/admin/users/:id/toggle-status
// @access  Private (Admin)
exports.toggleUserStatus = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      });
    }

    if (user.role === 'admin') {
      return res.status(400).json({
        success: false,
        message: 'Cannot modify admin account status.',
      });
    }

    user.isActive = !user.isActive;
    await user.save();

    res.status(200).json({
      success: true,
      message: `User ${user.isActive ? 'activated' : 'deactivated'} successfully.`,
      user,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a user and their associated data
// @route   DELETE /api/admin/users/:id
// @access  Private (Admin)
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      });
    }

    if (user.role === 'admin') {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete admin account.',
      });
    }

    if (user.role === 'recruiter') {
      const recruiterJobs = await Job.find({ recruiter: user._id }).select('_id');
      const jobIds = recruiterJobs.map((j) => j._id);
      await Application.deleteMany({ job: { $in: jobIds } });
      await Job.deleteMany({ recruiter: user._id });
      await Company.deleteOne({ recruiter: user._id });
    } else if (user.role === 'candidate') {
      await Application.deleteMany({ candidate: user._id });
    }

    await user.deleteOne();

    res.status(200).json({
      success: true,
      message: 'User and associated records deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all jobs for admin moderation
// @route   GET /api/admin/jobs
// @access  Private (Admin)
exports.getAllJobsAdmin = async (req, res, next) => {
  try {
    const { status = 'All', search = '' } = req.query;
    const query = {};

    if (status !== 'All') {
      query.status = status;
    }

    if (search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [{ title: regex }, { companyName: regex }, { location: regex }];
    }

    const jobs = await Job.find(query)
      .populate('recruiter', 'name email')
      .populate('company', 'name')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      jobs,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Admin delete any job
// @route   DELETE /api/admin/jobs/:id
// @access  Private (Admin)
exports.deleteJobAdmin = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found.',
      });
    }

    await Application.deleteMany({ job: job._id });
    await job.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Job posting removed by administrator.',
    });
  } catch (error) {
    next(error);
  }
};
