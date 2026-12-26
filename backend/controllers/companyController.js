const Company = require('../models/Company');
const User = require('../models/User');
const Job = require('../models/Job');

// @desc    Get current recruiter's company profile
// @route   GET /api/companies/me
// @access  Private (Recruiter)
exports.getMyCompany = async (req, res, next) => {
  try {
    const company = await Company.findOne({ recruiter: req.user._id });
    res.status(200).json({
      success: true,
      company: company || null,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create or update recruiter's company profile
// @route   PUT /api/companies/me
// @access  Private (Recruiter)
exports.upsertCompany = async (req, res, next) => {
  try {
    const { name, industry, website, location, size, foundedYear, description, logo } =
      req.body;

    if (!name || !location) {
      return res.status(400).json({
        success: false,
        message: 'Company name and location are required.',
      });
    }

    let company = await Company.findOne({ recruiter: req.user._id });

    if (company) {
      company.name = name.trim();
      company.industry = industry || company.industry;
      company.website = website !== undefined ? website.trim() : company.website;
      company.location = location.trim();
      company.size = size || company.size;
      company.foundedYear = foundedYear || company.foundedYear;
      company.description =
        description !== undefined ? description.trim() : company.description;
      company.logo = logo !== undefined ? logo.trim() : company.logo;
      await company.save();

      // Sync denormalized companyName on recruiter's jobs
      await Job.updateMany(
        { company: company._id },
        { companyName: company.name }
      );
    } else {
      company = await Company.create({
        name: name.trim(),
        recruiter: req.user._id,
        industry: industry || 'Technology',
        website: website || '',
        location: location.trim(),
        size: size || '11-50',
        foundedYear,
        description: description || '',
        logo: logo || '',
      });

      await User.findByIdAndUpdate(req.user._id, { company: company._id });
    }

    res.status(200).json({
      success: true,
      message: 'Company profile saved successfully.',
      company,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get public company profile & its active jobs
// @route   GET /api/companies/:id
// @access  Public
exports.getCompanyById = async (req, res, next) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found.',
      });
    }

    const jobs = await Job.find({ company: company._id, status: 'Active' }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      company,
      jobs,
    });
  } catch (error) {
    next(error);
  }
};
