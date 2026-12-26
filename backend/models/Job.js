const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
      maxlength: [120, 'Job title cannot exceed 120 characters'],
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    recruiter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    location: {
      type: String,
      required: [true, 'Job location is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Job category is required'],
      trim: true,
    },
    jobType: {
      type: String,
      enum: ['Full-Time', 'Part-Time', 'Remote', 'Contract', 'Internship'],
      required: [true, 'Job type is required'],
    },
    experience: {
      type: String,
      enum: [
        'Fresher (0-1 Years)',
        'Junior (1-3 Years)',
        'Mid-Level (3-5 Years)',
        'Senior (5+ Years)',
      ],
      required: [true, 'Experience level is required'],
    },
    salaryMin: {
      type: Number,
      required: [true, 'Minimum salary is required'],
      min: [0, 'Salary cannot be negative'],
    },
    salaryMax: {
      type: Number,
      required: [true, 'Maximum salary is required'],
      min: [0, 'Salary cannot be negative'],
    },
    salaryCurrency: {
      type: String,
      default: 'INR',
      enum: ['INR', 'USD', 'EUR', 'GBP'],
    },
    skills: {
      type: [String],
      required: [true, 'At least one skill is required'],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'Please provide at least one required skill',
      },
    },
    description: {
      type: String,
      required: [true, 'Job description is required'],
      trim: true,
    },
    requirements: {
      type: [String],
      default: [],
    },
    responsibilities: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ['Active', 'Closed'],
      default: 'Active',
    },
    featured: {
      type: Boolean,
      default: false,
    },
    applicantsCount: {
      type: Number,
      default: 0,
    },
    deadline: {
      type: Date,
    },
  },
  { timestamps: true }
);

jobSchema.index({
  title: 'text',
  companyName: 'text',
  skills: 'text',
  location: 'text',
});
jobSchema.index({ status: 1, createdAt: -1 });
jobSchema.index({ category: 1, jobType: 1, experience: 1 });
jobSchema.index({ recruiter: 1 });

module.exports = mongoose.model('Job', jobSchema);
