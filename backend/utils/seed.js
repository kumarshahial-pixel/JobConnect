require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Company = require('../models/Company');
const Job = require('../models/Job');
const Application = require('../models/Application');

const createSamplePdf = () => {
  const resumesDir = path.join(__dirname, '..', 'uploads', 'resumes');
  if (!fs.existsSync(resumesDir)) {
    fs.mkdirSync(resumesDir, { recursive: true });
  }
  const filePath = path.join(resumesDir, 'sample_candidate_resume.pdf');
  if (!fs.existsSync(filePath)) {
    const minimalPdf = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj
4 0 obj << /Length 68 >> stream
BT /F1 16 Tf 72 720 Td (JobConnect Candidate Resume - Aarav Sharma) Tj ET
endstream endobj
5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000241 00000 n 
0000000359 00000 n 
trailer << /Size 6 /Root 1 0 R >>
startxref
427
%%EOF`;
    fs.writeFileSync(filePath, minimalPdf);
  }
  return {
    filename: 'sample_candidate_resume.pdf',
    originalName: 'Aarav_Sharma_Resume.pdf',
    path: filePath,
    mimetype: 'application/pdf',
    size: fs.statSync(filePath).size,
    storageProvider: 'local',
    uploadedAt: new Date(),
  };
};

const seedData = async () => {
  try {
    await connectDB();

    await Application.deleteMany({});
    await Job.deleteMany({});
    await Company.deleteMany({});
    await User.deleteMany({});

    const sampleResume = createSamplePdf();

    // 1. Admin
    await User.create({
      name: 'Platform Admin',
      email: 'admin@jobconnect.com',
      password: 'Admin@123',
      role: 'admin',
      location: 'Bengaluru, India',
    });

    // 2. Recruiters
    const recruiter1 = await User.create({
      name: 'Ananya Deshmukh',
      email: 'recruiter@techpulse.in',
      password: 'Recruiter@123',
      role: 'recruiter',
      phone: '9876543210',
      location: 'Bengaluru, India',
    });

    const recruiter2 = await User.create({
      name: 'Vikramaditya Nair',
      email: 'talent@cloudscale.io',
      password: 'Recruiter@123',
      role: 'recruiter',
      phone: '9876501234',
      location: 'Hyderabad, India',
    });

    const recruiter3 = await User.create({
      name: 'Meera Krishnan',
      email: 'hr@finnovate.com',
      password: 'Recruiter@123',
      role: 'recruiter',
      phone: '9811223344',
      location: 'Mumbai, India',
    });

    // 3. Companies
    const company1 = await Company.create({
      name: 'TechPulse Solutions',
      recruiter: recruiter1._id,
      industry: 'Software & SaaS',
      website: 'https://techpulse.example.com',
      location: 'Bengaluru, India',
      size: '201-500',
      foundedYear: 2019,
      description:
        'TechPulse Solutions builds modern enterprise cloud applications, developer tooling, and AI-powered workflow automation for fast-growing businesses.',
    });

    const company2 = await Company.create({
      name: 'CloudScale Systems',
      recruiter: recruiter2._id,
      industry: 'Cloud Infrastructure',
      website: 'https://cloudscale.example.com',
      location: 'Hyderabad, India',
      size: '51-200',
      foundedYear: 2021,
      description:
        'CloudScale Systems specializes in distributed Kubernetes infrastructure, observability platforms, and zero-trust security engineering.',
    });

    const company3 = await Company.create({
      name: 'Finnovate Labs',
      recruiter: recruiter3._id,
      industry: 'FinTech',
      website: 'https://finnovate.example.com',
      location: 'Mumbai, India',
      size: '500+',
      foundedYear: 2017,
      description:
        'Finnovate Labs is transforming digital banking, real-time payments, and wealth management across India and Southeast Asia.',
    });

    recruiter1.company = company1._id;
    recruiter2.company = company2._id;
    recruiter3.company = company3._id;
    await Promise.all([recruiter1.save(), recruiter2.save(), recruiter3.save()]);

    // 4. Candidates
    const candidate1 = await User.create({
      name: 'Aarav Sharma',
      email: 'aarav.sharma@example.com',
      password: 'Candidate@123',
      role: 'candidate',
      phone: '9123456780',
      location: 'Bengaluru, India',
      headline: 'Full-Stack MERN Developer | React, Node.js, MongoDB',
      bio: 'Passionate full-stack engineer with 2+ years of experience building scalable web applications with React, Express, and MongoDB.',
      skills: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS', 'TypeScript'],
      experience: 'Junior (1-3 Years)',
      education: 'B.Tech in Computer Science, NIT Surathkal',
      portfolioUrl: 'https://aaravsharma.dev',
      linkedinUrl: 'https://linkedin.com/in/aaravsharma',
      resume: sampleResume,
    });

    const candidate2 = await User.create({
      name: 'Priya Verma',
      email: 'priya.verma@example.com',
      password: 'Candidate@123',
      role: 'candidate',
      phone: '9234567891',
      location: 'Pune, India',
      headline: 'UI/UX & Product Designer | Design Systems & Figma',
      bio: 'Product designer focused on accessible, conversion-driven web experiences and clean design systems.',
      skills: ['Figma', 'UI/UX Design', 'Design Systems', 'Prototyping', 'HTML/CSS'],
      experience: 'Mid-Level (3-5 Years)',
      education: 'B.Des, IIT Guwahati',
      resume: sampleResume,
    });

    const candidate3 = await User.create({
      name: 'Rohan Mehta',
      email: 'rohan.mehta@example.com',
      password: 'Candidate@123',
      role: 'candidate',
      phone: '9345678902',
      location: 'Delhi NCR, India',
      headline: 'Data Analyst & Python Developer | SQL, PowerBI',
      bio: 'Analytical problem solver turning complex product telemetry into actionable growth insights.',
      skills: ['Python', 'SQL', 'PowerBI', 'Pandas', 'Statistics'],
      experience: 'Fresher (0-1 Years)',
      education: 'B.Sc in Data Science',
      resume: sampleResume,
    });

    // 5. Jobs
    const jobsPayload = [
      {
        title: 'Senior Full-Stack MERN Developer',
        company: company1._id,
        companyName: company1.name,
        recruiter: recruiter1._id,
        location: 'Bengaluru, India',
        category: 'Software Development',
        jobType: 'Full-Time',
        experience: 'Mid-Level (3-5 Years)',
        salaryMin: 1800000,
        salaryMax: 2800000,
        salaryCurrency: 'INR',
        skills: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'TypeScript', 'AWS'],
        description:
          'We are looking for a Senior Full-Stack MERN Developer to architect and ship high-performance SaaS modules used by thousands of enterprise teams.',
        requirements: [
          '3+ years of production experience with React, Node.js, and MongoDB',
          'Strong understanding of RESTful API design and JWT authentication',
          'Experience with Tailwind CSS and modern state management',
        ],
        responsibilities: [
          'Design and implement end-to-end product features',
          'Optimize database queries and backend API performance',
          'Mentor junior engineers and conduct thorough code reviews',
        ],
        featured: true,
        status: 'Active',
      },
      {
        title: 'Frontend React Engineer',
        company: company1._id,
        companyName: company1.name,
        recruiter: recruiter1._id,
        location: 'Remote',
        category: 'Software Development',
        jobType: 'Remote',
        experience: 'Junior (1-3 Years)',
        salaryMin: 900000,
        salaryMax: 1500000,
        salaryCurrency: 'INR',
        skills: ['React.js', 'Vite', 'Tailwind CSS', 'JavaScript', 'Axios'],
        description:
          'Join our core frontend team to craft responsive, accessible, and fast user interfaces for our flagship workflow suite.',
        requirements: [
          '1-3 years of hands-on React.js experience',
          'Proficiency in Tailwind CSS and responsive layouts',
          'Familiarity with REST APIs and Git workflows',
        ],
        responsibilities: [
          'Build reusable UI components and interactive dashboards',
          'Collaborate closely with product designers and backend engineers',
        ],
        featured: true,
        status: 'Active',
      },
      {
        title: 'Product UI/UX Designer',
        company: company3._id,
        companyName: company3.name,
        recruiter: recruiter3._id,
        location: 'Mumbai, India',
        category: 'Design & UI/UX',
        jobType: 'Full-Time',
        experience: 'Mid-Level (3-5 Years)',
        salaryMin: 1400000,
        salaryMax: 2200000,
        salaryCurrency: 'INR',
        skills: ['Figma', 'Design Systems', 'User Research', 'Prototyping', 'Wireframing'],
        description:
          'Shape the next generation of FinTech mobile and web experiences for millions of retail and institutional users.',
        requirements: [
          'Strong portfolio demonstrating end-to-end product design',
          'Deep expertise in Figma components and design tokens',
        ],
        responsibilities: [
          'Lead user research, wireframing, and high-fidelity prototyping',
          'Maintain and evolve the Finnovate Design System',
        ],
        featured: true,
        status: 'Active',
      },
      {
        title: 'DevOps & Cloud Infrastructure Engineer',
        company: company2._id,
        companyName: company2.name,
        recruiter: recruiter2._id,
        location: 'Hyderabad, India',
        category: 'DevOps & Cloud',
        jobType: 'Full-Time',
        experience: 'Senior (5+ Years)',
        salaryMin: 2400000,
        salaryMax: 3600000,
        salaryCurrency: 'INR',
        skills: ['Kubernetes', 'Docker', 'Terraform', 'AWS', 'CI/CD', 'Linux'],
        description:
          'Own multi-region Kubernetes clusters, automated CI/CD pipelines, and observability tooling at CloudScale Systems.',
        requirements: [
          '5+ years managing AWS/GCP production workloads',
          'Production Kubernetes and Terraform experience',
        ],
        responsibilities: [
          'Improve deployment reliability and infrastructure-as-code coverage',
          'Lead incident response and SRE best practices',
        ],
        featured: true,
        status: 'Active',
      },
      {
        title: 'Data Analyst',
        company: company3._id,
        companyName: company3.name,
        recruiter: recruiter3._id,
        location: 'Mumbai, India',
        category: 'Data & Analytics',
        jobType: 'Full-Time',
        experience: 'Junior (1-3 Years)',
        salaryMin: 800000,
        salaryMax: 1300000,
        salaryCurrency: 'INR',
        skills: ['SQL', 'Python', 'PowerBI', 'Excel', 'Data Modeling'],
        description:
          'Analyze payment funnels, cohort retention, and risk metrics to guide strategic product decisions.',
        requirements: [
          'Strong SQL and Python data manipulation skills',
          'Experience building executive dashboards in PowerBI or Tableau',
        ],
        responsibilities: [
          'Build automated KPI reporting pipelines',
          'Partner with product managers on A/B test analysis',
        ],
        featured: true,
        status: 'Active',
      },
      {
        title: 'Backend Node.js Engineer',
        company: company2._id,
        companyName: company2.name,
        recruiter: recruiter2._id,
        location: 'Hyderabad, India',
        category: 'Software Development',
        jobType: 'Full-Time',
        experience: 'Mid-Level (3-5 Years)',
        salaryMin: 1600000,
        salaryMax: 2400000,
        salaryCurrency: 'INR',
        skills: ['Node.js', 'Express.js', 'MongoDB', 'Redis', 'Microservices'],
        description:
          'Build resilient, low-latency APIs and event-driven microservices powering real-time telemetry ingestion.',
        requirements: [
          '3+ years in Node.js and distributed backend systems',
          'Solid experience with MongoDB indexing and Redis caching',
        ],
        responsibilities: [
          'Architect scalable backend services and APIs',
          'Ensure high test coverage and security compliance',
        ],
        featured: true,
        status: 'Active',
      },
      {
        title: 'Product Manager – Growth',
        company: company3._id,
        companyName: company3.name,
        recruiter: recruiter3._id,
        location: 'Bengaluru, India',
        category: 'Product Management',
        jobType: 'Full-Time',
        experience: 'Mid-Level (3-5 Years)',
        salaryMin: 2000000,
        salaryMax: 3000000,
        salaryCurrency: 'INR',
        skills: ['Product Strategy', 'Analytics', 'A/B Testing', 'Roadmapping', 'Agile'],
        description:
          'Drive user acquisition, onboarding conversion, and retention across Finnovate consumer products.',
        requirements: [
          '3+ years of B2C/FinTech product management experience',
          'Data-driven mindset with strong communication skills',
        ],
        responsibilities: [
          'Own the growth product roadmap and quarterly OKRs',
          'Coordinate cross-functional engineering and design sprints',
        ],
        featured: false,
        status: 'Active',
      },
      {
        title: 'Digital Marketing Specialist',
        company: company1._id,
        companyName: company1.name,
        recruiter: recruiter1._id,
        location: 'Pune, India',
        category: 'Marketing',
        jobType: 'Full-Time',
        experience: 'Junior (1-3 Years)',
        salaryMin: 600000,
        salaryMax: 1000000,
        salaryCurrency: 'INR',
        skills: ['SEO', 'Google Ads', 'Content Marketing', 'Analytics', 'HubSpot'],
        description:
          'Scale organic and paid acquisition channels for TechPulse SaaS products across global markets.',
        requirements: [
          '1-3 years in B2B SaaS digital marketing',
          'Hands-on experience with SEO and performance campaigns',
        ],
        responsibilities: [
          'Manage paid search, LinkedIn campaigns, and SEO content calendar',
          'Track CAC, MQLs, and conversion metrics weekly',
        ],
        featured: false,
        status: 'Active',
      },
      {
        title: 'Software Engineering Intern (MERN)',
        company: company1._id,
        companyName: company1.name,
        recruiter: recruiter1._id,
        location: 'Bengaluru, India',
        category: 'Software Development',
        jobType: 'Internship',
        experience: 'Fresher (0-1 Years)',
        salaryMin: 300000,
        salaryMax: 480000,
        salaryCurrency: 'INR',
        skills: ['JavaScript', 'React.js', 'Node.js', 'Git', 'MongoDB'],
        description:
          '6-month paid internship with full-time conversion opportunity for final-year students and fresh graduates.',
        requirements: [
          'Strong fundamentals in JavaScript, HTML, CSS, and React',
          'Personal or academic full-stack projects on GitHub',
        ],
        responsibilities: [
          'Ship real production features alongside senior mentors',
          'Write clean, documented code and participate in sprint demos',
        ],
        featured: false,
        status: 'Active',
      },
      {
        title: 'Financial Risk Analyst',
        company: company3._id,
        companyName: company3.name,
        recruiter: recruiter3._id,
        location: 'Mumbai, India',
        category: 'Finance',
        jobType: 'Full-Time',
        experience: 'Junior (1-3 Years)',
        salaryMin: 1000000,
        salaryMax: 1600000,
        salaryCurrency: 'INR',
        skills: ['Financial Modeling', 'SQL', 'Risk Management', 'Excel', 'Compliance'],
        description:
          'Evaluate credit and transaction risk models to safeguard Finnovate lending and payment operations.',
        requirements: [
          'Bachelor degree in Finance, Economics, or Engineering',
          'Experience with quantitative risk analysis and SQL',
        ],
        responsibilities: [
          'Monitor portfolio risk indicators and fraud patterns',
          'Prepare monthly risk committee reports',
        ],
        featured: false,
        status: 'Active',
      },
      {
        title: 'Enterprise Account Executive',
        company: company2._id,
        companyName: company2.name,
        recruiter: recruiter2._id,
        location: 'Delhi NCR, India',
        category: 'Sales & Business',
        jobType: 'Full-Time',
        experience: 'Mid-Level (3-5 Years)',
        salaryMin: 1500000,
        salaryMax: 2500000,
        salaryCurrency: 'INR',
        skills: ['B2B Sales', 'Enterprise SaaS', 'Negotiation', 'CRM', 'Cloud'],
        description:
          'Lead enterprise sales cycles for CloudScale observability solutions across India and APAC.',
        requirements: [
          '3+ years closing enterprise SaaS or cloud infrastructure deals',
          'Proven track record of exceeding annual quotas',
        ],
        responsibilities: [
          'Build and manage a strong enterprise sales pipeline',
          'Partner with solutions architects on technical demos',
        ],
        featured: false,
        status: 'Active',
      },
      {
        title: 'Technical Recruiter (Contract)',
        company: company2._id,
        companyName: company2.name,
        recruiter: recruiter2._id,
        location: 'Remote',
        category: 'Human Resources',
        jobType: 'Contract',
        experience: 'Junior (1-3 Years)',
        salaryMin: 700000,
        salaryMax: 1100000,
        salaryCurrency: 'INR',
        skills: ['Technical Recruiting', 'Sourcing', 'LinkedIn Recruiter', 'ATS'],
        description:
          'Partner with engineering leaders to source and hire top backend, DevOps, and security talent.',
        requirements: [
          '1-3 years hiring software and cloud engineers',
          'Strong candidate experience and stakeholder management',
        ],
        responsibilities: [
          'Manage end-to-end hiring pipelines from sourcing to offer',
        ],
        featured: false,
        status: 'Closed',
      },
    ];

    const createdJobs = await Job.insertMany(jobsPayload);

    // 6. Applications
    const applicationsPayload = [
      {
        job: createdJobs[0]._id,
        candidate: candidate1._id,
        recruiter: recruiter1._id,
        status: 'Shortlisted',
        coverLetter:
          'I have 2+ years of production MERN stack experience and would love to contribute to TechPulse SaaS modules.',
        resumeSnapshot: sampleResume,
      },
      {
        job: createdJobs[1]._id,
        candidate: candidate1._id,
        recruiter: recruiter1._id,
        status: 'Pending',
        coverLetter:
          'Excited about the remote Frontend React Engineer role. I build fast, accessible UIs with React, Vite, and Tailwind CSS.',
        resumeSnapshot: sampleResume,
      },
      {
        job: createdJobs[5]._id,
        candidate: candidate1._id,
        recruiter: recruiter2._id,
        status: 'Hired',
        coverLetter:
          'Passionate about Node.js microservices and MongoDB performance tuning.',
        resumeSnapshot: sampleResume,
      },
      {
        job: createdJobs[2]._id,
        candidate: candidate2._id,
        recruiter: recruiter3._id,
        status: 'Shortlisted',
        coverLetter:
          'I specialize in FinTech design systems and accessible user flows in Figma.',
        resumeSnapshot: sampleResume,
      },
      {
        job: createdJobs[4]._id,
        candidate: candidate3._id,
        recruiter: recruiter3._id,
        status: 'Pending',
        coverLetter:
          'Strong SQL, Python, and PowerBI skills ready to support Finnovate analytics.',
        resumeSnapshot: sampleResume,
      },
      {
        job: createdJobs[8]._id,
        candidate: candidate3._id,
        recruiter: recruiter1._id,
        status: 'Rejected',
        coverLetter: 'Eager to grow as a full-stack developer during this internship.',
        resumeSnapshot: sampleResume,
      },
    ];

    await Application.insertMany(applicationsPayload);

    // Update applicantsCount accurately on each job
    for (const job of createdJobs) {
      const count = applicationsPayload.filter(
        (a) => a.job.toString() === job._id.toString()
      ).length;
      if (count > 0) {
        await Job.findByIdAndUpdate(job._id, { applicantsCount: count });
      }
    }

    console.log('Database seeded successfully!');
    console.log('--- Demo Credentials ---');
    console.log('Admin:     admin@jobconnect.com / Admin@123');
    console.log('Recruiter: recruiter@techpulse.in / Recruiter@123');
    console.log('Candidate: aarav.sharma@example.com / Candidate@123');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedData();
