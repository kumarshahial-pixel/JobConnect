const mongoose = require('mongoose');

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      maxlength: [120, 'Company name cannot exceed 120 characters'],
    },
    recruiter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    industry: {
      type: String,
      trim: true,
      default: 'Technology',
    },
    website: {
      type: String,
      trim: true,
      default: '',
    },
    location: {
      type: String,
      trim: true,
      required: [true, 'Company location is required'],
    },
    size: {
      type: String,
      enum: ['1-10', '11-50', '51-200', '201-500', '500+'],
      default: '11-50',
    },
    foundedYear: {
      type: Number,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
      default: '',
    },
    logo: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
);

companySchema.index({ name: 'text', industry: 'text', location: 'text' });

module.exports = mongoose.model('Company', companySchema);
