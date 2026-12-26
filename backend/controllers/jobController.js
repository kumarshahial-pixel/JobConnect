const Job = require('../models/Job');
const Company = require('../models/Company');
const Application = require('../models/Application');
const User = require('../models/User');

// @desc    Get all jobs with search, filters, sorting, and pagination
// @route   GET /api/jobs
// @access  Public
exports.getJobs = async (req, res, next) => {
  try {
    const {
      search = '',
      location = '',
      category = '',
      jobType = '',
      experience = '',
      status = 'Active',
      featured,
      sort = 'newest',
      page = 1,
      limit = 9,
    } = req.query;

    const query = {};

    if (status && status !== 'All') {
      query.status = status;
    }

    if (featured === 'true') {
      query.featured = true;
    }

    if (search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [
        { title: regex },
        { companyName: regex },
        { skills: regex },
      ];
    }

    if (location.trim()) {
      query.location = new RegExp(location.trim(), 'i');
    }

    if (category && category !== 'All') {
      query.category = category;
    }

    if (jobType && jobType !== 'All') {
      query.jobType = jobType;
    }

    if (experience && experience !== 'All') {
      query.experience = experience;
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'oldest') {
      sortOption = { createdAt: 1 };
    } else if (sort === 'salary_high') {
      sortOption = { salaryMax: -1, createdAt: -1 };
    } else if (sort === 'relevant') {
      sortOption = { featured: -1, applicantsCount: -1, createdAt: -1 };
    }

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 9));
    const skip = (pageNum - 1) * limitNum;

    const [jobs, total] = await Promise.all([
      Job.find(query)
        .populate('company', 'name industry location size website logo')
        .sort(sortOption)
        .skip(skip)
        .limit(limitNum),
      Job.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      jobs,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum) || 1,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single job details
// @route   GET /api/jobs/:id
// @access  Public (optionally checks if authenticated candidate applied)
exports.getJobById = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('company', 'name industry location size website description foundedYear logo')
      .populate('recruiter', 'name email');

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job posting not found.',
      });
    }

    res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new job posting
// @route   POST /api/jobs
// @access  Private (Recruiter)
exports.createJob = async (req, res, next) => {
  try {
    const {
      title,
      companyName,
      location,
      category,
      jobType,
      experience,
      salaryMin,
      salaryMax,
      salaryCurrency,
      skills,
      description,
      requirements,
      responsibilities,
      status,
      featured,
      deadline,
    } = req.body;

    if (
      !title ||
      !location ||
      !category ||
      !jobType ||
      !experience ||
      salaryMin === undefined ||
      salaryMax === undefined ||
      !description
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required job fields.',
      });
    }

    if (Number(salaryMax) < Number(salaryMin)) {
      return res.status(400).json({
        success: false,
        message: 'Maximum salary must be greater than or equal to minimum salary.',
      });
    }

    // Find or auto-create recruiter's company profile
    let company = await Company.findOne({ recruiter: req.user._id });
    if (!company) {
      company = await Company.create({
        name: (companyName && companyName.trim()) || `${req.user.name}'s Company`,
        recruiter: req.user._id,
        location: location.trim(),
      });
      await User.findByIdAndUpdate(req.user._id, { company: company._id });
    }

    const parsedSkills = Array.isArray(skills)
      ? skills.map((s) => s.trim()).filter(Boolean)
      : typeof skills === 'string'
      ? skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      : [];

    if (parsedSkills.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide at least one required skill.',
      });
    }

    const parseList = (val) => {
      if (Array.isArray(val)) return val.map((item) => item.trim()).filter(Boolean);
      if (typeof val === 'string') {
        return val
          .split('\n')
          .map((item) => item.trim())
          .filter(Boolean);
      }
      return [];
    };

    const job = await Job.create({
      title: title.trim(),
      company: company._id,
      companyName: (companyName && companyName.trim()) || company.name,
      recruiter: req.user._id,
      location: location.trim(),
      category: category.trim(),
      jobType,
      experience,
      salaryMin: Number(salaryMin),
      salaryMax: Number(salaryMax),
      salaryCurrency: salaryCurrency || 'INR',
      skills: parsedSkills,
      description: description.trim(),
      requirements: parseList(requirements),
      responsibilities: parseList(responsibilities),
      status: status || 'Active',
      featured: Boolean(featured),
      deadline: deadline || undefined,
    });

    res.status(201).json({
      success: true,
      message: 'Job posted successfully.',
      job,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a job posting
// @route   PUT /api/jobs/:id
// @access  Private (Recruiter owner or Admin)
exports.updateJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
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
        message: 'You are not authorized to edit this job posting.',
      });
    }

    const updates = { ...req.body };

    if (typeof updates.skills === 'string') {
      updates.skills = updates.skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }

    if (typeof updates.requirements === 'string') {
      updates.requirements = updates.requirements
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
    }

    if (typeof updates.responsibilities === 'string') {
      updates.responsibilities = updates.responsibilities
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
    }

    if (
      updates.salaryMin !== undefined &&
      updates.salaryMax !== undefined &&
      Number(updates.salaryMax) < Number(updates.salaryMin)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Maximum salary must be greater than or equal to minimum salary.',
      });
    }

    const updatedJob = await Job.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Job updated successfully.',
      job: updatedJob,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a job posting
// @route   DELETE /api/jobs/:id
// @access  Private (Recruiter owner or Admin)
exports.deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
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
        message: 'You are not authorized to delete this job posting.',
      });
    }

    await Application.deleteMany({ job: job._id });
    await job.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Job posting and related applications deleted.',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get jobs posted by current recruiter
// @route   GET /api/jobs/recruiter/my-jobs
// @access  Private (Recruiter)
exports.getRecruiterJobs = async (req, res, next) => {
  try {
    const jobs = await Job.find({ recruiter: req.user._id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      jobs,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get recruiter dashboard statistics
// @route   GET /api/jobs/recruiter/stats
// @access  Private (Recruiter)
exports.getRecruiterStats = async (req, res, next) => {
  try {
    const recruiterId = req.user._id;

    const [jobs, applications] = await Promise.all([
      Job.find({ recruiter: recruiterId }).sort({ createdAt: -1 }),
      Application.find({ recruiter: recruiterId })
        .populate('candidate', 'name email location headline skills')
        .populate('job', 'title')
        .sort({ createdAt: -1 }),
    ]);

    const activeJobs = jobs.filter((j) => j.status === 'Active').length;
    const closedJobs = jobs.filter((j) => j.status === 'Closed').length;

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

    const jobApplicantChart = jobs.slice(0, 6).map((j) => ({
      name: j.title.length > 18 ? `${j.title.slice(0, 18)}...` : j.title,
      applicants: j.applicantsCount || 0,
    }));

    res.status(200).json({
      success: true,
      stats: {
        totalJobs: jobs.length,
        activeJobs,
        closedJobs,
        totalApplicants: applications.length,
        pending: statusCounts.Pending,
        shortlisted: statusCounts.Shortlisted,
        hired: statusCounts.Hired,
        rejected: statusCounts.Rejected,
      },
      statusBreakdown: [
        { name: 'Pending', count: statusCounts.Pending },
        { name: 'Shortlisted', count: statusCounts.Shortlisted },
        { name: 'Hired', count: statusCounts.Hired },
        { name: 'Rejected', count: statusCounts.Rejected },
      ],
      jobApplicantChart,
      recentApplications: applications.slice(0, 5),
      recentJobs: jobs.slice(0, 5),
    });
  } catch (error) {
    next(error);
  }
};
