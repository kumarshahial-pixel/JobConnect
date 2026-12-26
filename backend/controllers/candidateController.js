const fs = require('fs');
const path = require('path');
const User = require('../models/User');
const Application = require('../models/Application');
const { removeLocalResume } = require('../middleware/upload');

// @desc    Update candidate profile
// @route   PUT /api/candidate/profile
// @access  Private (Candidate)
exports.updateProfile = async (req, res, next) => {
  try {
    const allowedFields = [
      'name',
      'phone',
      'location',
      'headline',
      'bio',
      'skills',
      'experience',
      'education',
      'portfolioUrl',
      'linkedinUrl',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        if (field === 'skills' && typeof req.body.skills === 'string') {
          updates.skills = req.body.skills
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
        } else {
          updates[field] = req.body[field];
        }
      }
    }

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    }).select('-password');

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      user,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Upload or replace candidate resume
// @route   POST /api/candidate/resume
// @access  Private (Candidate)
exports.uploadCandidateResume = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please select a PDF, DOC, or DOCX file to upload.',
      });
    }

    const user = await User.findById(req.user._id);

    // Delete previous resume file if it exists
    if (user.resume && user.resume.path) {
      removeLocalResume(user.resume.path);
    }

    user.resume = {
      filename: req.file.filename,
      originalName: req.file.originalname,
      path: req.file.path,
      mimetype: req.file.mimetype,
      size: req.file.size,
      storageProvider: 'local',
      uploadedAt: new Date(),
    };

    await user.save();

    const updatedUser = await User.findById(user._id).select('-password');

    res.status(200).json({
      success: true,
      message: 'Resume uploaded successfully.',
      resume: updatedUser.resume,
      user: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Download candidate's own resume
// @route   GET /api/candidate/resume/download
// @access  Private (Candidate)
exports.downloadMyResume = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user.resume || !user.resume.path) {
      return res.status(404).json({
        success: false,
        message: 'No resume uploaded yet.',
      });
    }

    const resolvedPath = path.resolve(user.resume.path);
    if (!fs.existsSync(resolvedPath)) {
      return res.status(404).json({
        success: false,
        message: 'Resume file not found on server.',
      });
    }

    res.download(resolvedPath, user.resume.originalName || user.resume.filename);
  } catch (error) {
    next(error);
  }
};

// @desc    Get candidate dashboard stats
// @route   GET /api/candidate/stats
// @access  Private (Candidate)
exports.getCandidateStats = async (req, res, next) => {
  try {
    const candidateId = req.user._id;

    const [applications, user] = await Promise.all([
      Application.find({ candidate: candidateId })
        .populate({
          path: 'job',
          select: 'title companyName location jobType salaryMin salaryMax salaryCurrency status',
        })
        .sort({ createdAt: -1 }),
      User.findById(candidateId).select('-password'),
    ]);

    const statusCounts = {
      Pending: 0,
      Shortlisted: 0,
      Rejected: 0,
      Hired: 0,
    };

    applications.forEach((app) => {
      if (statusCounts[app.status] !== undefined) {
        statusCounts[app.status] += 1;
      }
    });

    // Calculate profile completeness percentage
    const checks = [
      Boolean(user.name),
      Boolean(user.phone),
      Boolean(user.location),
      Boolean(user.headline),
      Boolean(user.bio),
      Array.isArray(user.skills) && user.skills.length > 0,
      Boolean(user.experience),
      Boolean(user.resume && user.resume.filename),
    ];
    const completedCount = checks.filter(Boolean).length;
    const profileCompleteness = Math.round((completedCount / checks.length) * 100);

    res.status(200).json({
      success: true,
      stats: {
        totalApplications: applications.length,
        pending: statusCounts.Pending,
        shortlisted: statusCounts.Shortlisted,
        rejected: statusCounts.Rejected,
        hired: statusCounts.Hired,
        profileCompleteness,
        hasResume: Boolean(user.resume && user.resume.filename),
      },
      statusBreakdown: [
        { name: 'Pending', count: statusCounts.Pending },
        { name: 'Shortlisted', count: statusCounts.Shortlisted },
        { name: 'Hired', count: statusCounts.Hired },
        { name: 'Rejected', count: statusCounts.Rejected },
      ],
      recentApplications: applications.slice(0, 5),
    });
  } catch (error) {
    next(error);
  }
};
