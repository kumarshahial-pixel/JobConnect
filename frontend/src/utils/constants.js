export const JOB_CATEGORIES = [
  'Software Development',
  'Data & Analytics',
  'Design & UI/UX',
  'DevOps & Cloud',
  'Product Management',
  'Marketing',
  'Finance',
  'Sales & Business',
  'Human Resources',
  'Customer Support',
];

export const JOB_TYPES = [
  'Full-Time',
  'Part-Time',
  'Remote',
  'Contract',
  'Internship',
];

export const EXPERIENCE_LEVELS = [
  'Fresher (0-1 Years)',
  'Junior (1-3 Years)',
  'Mid-Level (3-5 Years)',
  'Senior (5+ Years)',
];

export const formatSalary = (min, max, currency = 'INR') => {
  if (currency === 'INR') {
    const formatLPA = (val) => {
      if (val >= 100000) {
        return `₹${(val / 100000).toFixed(val % 100000 === 0 ? 0 : 1)} LPA`;
      }
      return `₹${val.toLocaleString('en-IN')}`;
    };
    return `${formatLPA(min)} - ${formatLPA(max)}`;
  }
  const symbols = { USD: '$', EUR: '€', GBP: '£' };
  const sym = symbols[currency] || '$';
  return `${sym}${Number(min).toLocaleString()} - ${sym}${Number(max).toLocaleString()}`;
};

export const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export const DEVELOPER_INFO = {
  name: 'Shahil Kumar',
  role: 'Full-Stack MERN Stack Developer',
  github: 'https://github.com/kumarshahial-pixel',
  email: 'kumarshahial@gmail.com',
  mobile: '7482933897',
  attribution: 'Designed & Developed by Shahil Kumar – Full-Stack MERN Stack Developer.',
};
