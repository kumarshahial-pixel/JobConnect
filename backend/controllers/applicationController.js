const fs = require('fs');
const path = require('path');
const Application = require('../models/Application');
const Job = require('../models/Job');
const User = require('../models/User');

// @desc    Apply for a job
// @route   POST /api/applications/:jobId
// @access  Private (Candidate)
exports.applyForJob = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const { coverLetter } = req.body;

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job posting not found.',
      });
    }

    if (job.status !== 'Active') {
      return res.status(400).json({
        success: false,
        message: 'This job posting is closed and no longer accepting applications.',
      });
    }

    const existing = await Application.findOne({
      job: jobId,
      candidate: req.user._id,
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'You have already applied for this job.',
      });
    }

    const candidate = await User.findById(req.user._id);
    const resumeSnapshot =
      candidate.resume && candidate.resume.path
        ? {
            filename: candidate.resume.filename,
            originalName: candidate.resume.originalName,
            path: candidate.resume.path,
            mimetype: candidate.resume.mimetype,
            size: candidate.resume.size,
          }
        : undefined;

    const application = await Application.create({
      job: job._id,
      candidate: req.user._id,
      recruiter: job.recruiter,
      coverLetter: coverLetter ? coverLetter.trim() : '',
      resumeSnapshot,
    });

    await Job.findByIdAndUpdate(job._id, { $inc: { applicantsCount: 1 } });

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully.',
      application,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current candidate's applications
// @route   GET /api/applications/my-applications
// @access  Private (Candidate)
exports.getMyApplications = async (req, res, next) => {
  try {
    const applications = await Application.find({ candidate: req.user._id })
      .populate({
        path: 'job',
        select:
          'title companyName location jobType experience salaryMin salaryMax salaryCurrency status category createdAt',
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      applications,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Check if candidate has applied to a specific job
// @route   GET /api/applications/check/:jobId
// @access  Private (Candidate)
exports.checkApplicationStatus = async (req, res, next) => {
  try {
    const application = await Application.findOne({
      job: req.params.jobId,
      candidate: req.user._id,
    });

    res.status(200).json({
      success: true,
      applied: Boolean(application),
      application: application || null,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Withdraw an application
// @route   DELETE /api/applications/:id
// @access  Private (Candidate owner)
exports.withdrawApplication = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found.',
      });
    }

    if (application.candidate.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to withdraw this application.',
      });
    }

    if (application.status === 'Hired') {
      return res.status(400).json({
        success: false,
        message: 'Cannot withdraw an application that has already been hired.',
      });
    }

    await Job.findByIdAndUpdate(application.job, {
      $inc: { applicantsCount: -1 },
    });
    await application.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Application withdrawn successfully.',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get applicants for a specific job
// @route   GET /api/applications/job/:jobId
// @access  Private (Recruiter owner or Admin)
exports.getJobApplicants = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job posting not found.',
      });
    }

    if (
      job.recruiter.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to view applicants for this job.',
      });
    }

    const applications = await Application.find({ job: job._id })
      .populate(
        'candidate',
        'name email phone location headline skills experience education portfolioUrl linkedinUrl resume'
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      job,
      applications,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all applicants across all jobs of current recruiter
// @route   GET /api/applications/recruiter/all
// @access  Private (Recruiter)
exports.getAllRecruiterApplicants = async (req, res, next) => {
  try {
    const { jobId, status } = req.query;
    const query = { recruiter: req.user._id };

    if (jobId && jobId !== 'All') {
      query.job = jobId;
    }
    if (status && status !== 'All') {
      query.status = status;
    }

    const applications = await Application.find(query)
      .populate('job', 'title companyName location jobType status')
      .populate(
        'candidate',
        'name email phone location headline skills experience education portfolioUrl linkedinUrl resume'
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      applications,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update application status (Pending, Shortlisted, Rejected, Hired)
// @route   PATCH /api/applications/:id/status
// @access  Private (Recruiter owner or Admin)
exports.updateApplicationStatus = async (req, res, next) => {
  try {
    const { status, recruiterNotes } = req.body;
    const validStatuses = ['Pending', 'Shortlisted', 'Rejected', 'Hired'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Must be Pending, Shortlisted, Rejected, or Hired.',
      });
    }

    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found.',
      });
    }

    if (
      application.recruiter.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to update this application.',
      });
    }

    application.status = status;
    if (recruiterNotes !== undefined) {
      application.recruiterNotes = recruiterNotes.trim();
    }
    await application.save();

    res.status(200).json({
      success: true,
      message: `Application status updated to ${status}.`,
      application,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Protected resume download for an application
// @route   GET /api/applications/:id/resume
// @access  Private (Authorized Recruiter, Candidate owner, or Admin)
exports.downloadApplicantResume = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id).populate(
      'candidate',
      'name resume'
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found.',
      });
    }

    const isOwnerCandidate =
      application.candidate._id.toString() === req.user._id.toString();
    const isOwnerRecruiter =
      application.recruiter.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwnerCandidate && !isOwnerRecruiter && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to download this resume.',
      });
    }

    const resumeFile =
      application.resumeSnapshot && application.resumeSnapshot.path
        ? application.resumeSnapshot
        : application.candidate.resume;

    if (!resumeFile || !resumeFile.path) {
      return res.status(404).json({
        success: false,
        message: 'Candidate has not uploaded a resume.',
      });
    }

    const resolvedPath = path.resolve(resumeFile.path);
    if (!fs.existsSync(resolvedPath)) {
      return res.status(404).json({
        success: false,
        message: 'Resume file not found on server.',
      });
    }

    res.download(resolvedPath, resumeFile.originalName || resumeFile.filename);
  } catch (error) {
    next(error);
  }
};
