# JobConnect – Online Job Portal

**JobConnect** is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) online job portal engineered with role-based access control, secure JWT authentication, protected resume uploads and downloads, real-time application tracking, and interactive hiring analytics.

---

## Project Overview

JobConnect connects job seekers, recruiters, and platform administrators through three dedicated, role-secured workflows:

- **Candidates** can build their profile, upload/replace PDF/DOC/DOCX resumes, search and filter jobs, apply with a cover letter, track application statuses in real time, and withdraw applications.
- **Recruiters** can manage their company profile, create/edit/delete/close job postings, filter applicants, securely download candidate resumes, and update hiring statuses (`Pending`, `Shortlisted`, `Rejected`, `Hired`).
- **Administrators** have a centralized analytics dashboard with platform-wide metrics, Recharts visualizations, user moderation (activate/suspend/delete), and job moderation.

---

## Main Features

### Candidate Features
- Secure registration and JWT login
- Personal profile management (headline, bio, skills, experience, education, portfolio/LinkedIn links)
- Resume upload & replacement (`.pdf`, `.doc`, `.docx` up to 5MB) with backend validation
- Job search by title, company, and skills
- Multi-criteria filtering (location, category, experience level, job type), sorting, and pagination
- One-click job application with duplicate-application prevention
- Real-time application tracking & withdrawal
- Candidate dashboard with profile completeness meter and status breakdown chart

### Recruiter Features
- Recruiter registration with automatic company profile initialization
- Company profile management (name, industry, location, size, website, description)
- Full job posting CRUD (create, edit, close/reopen, delete)
- Applicant management filtered by job posting and application status
- Protected resume download endpoint (authorized only to the owning recruiter, candidate, or admin)
- Application status pipeline updates (`Pending`, `Shortlisted`, `Rejected`, `Hired`)
- Recruiter analytics dashboard with applicants-per-job and pipeline charts

### Admin Features
- Secure admin login
- Platform-wide KPIs (total users, candidates, recruiters, companies, jobs, applications)
- Interactive Recharts bar and pie charts (`Jobs by Category`, `Applications by Status`)
- User management (filter by role, suspend/activate accounts, delete users)
- Job moderation (inspect and remove inappropriate or expired job postings)

---

## Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React.js 18, Vite, Tailwind CSS v4, React Router v7, Axios, Lucide React, React Hot Toast, Recharts |
| **Backend** | Node.js, Express.js, Mongoose, JWT (`jsonwebtoken`), `bcryptjs`, Multer, CORS, `dotenv` |
| **Database** | MongoDB with indexed Mongoose schemas |

---

## Project Folder Structure

```text
JobConnect – Online Job Portal/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── adminController.js
│   │   ├── applicationController.js
│   │   ├── authController.js
│   │   ├── candidateController.js
│   │   ├── companyController.js
│   │   ├── jobController.js
│   │   └── statsController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── upload.js
│   ├── models/
│   │   ├── Application.js
│   │   ├── Company.js
│   │   ├── Job.js
│   │   └── User.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── applicationRoutes.js
│   │   ├── authRoutes.js
│   │   ├── candidateRoutes.js
│   │   ├── companyRoutes.js
│   │   ├── jobRoutes.js
│   │   └── statsRoutes.js
│   ├── uploads/
│   │   └── resumes/
│   ├── utils/
│   │   └── seed.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── components/
│   │   │   ├── DashboardLayout.jsx
│   │   │   ├── DeveloperCard.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── JobCard.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   │   └── AdminDashboard.jsx
│   │   │   ├── candidate/
│   │   │   │   ├── CandidateDashboard.jsx
│   │   │   │   ├── CandidateProfilePage.jsx
│   │   │   │   └── MyApplicationsPage.jsx
│   │   │   ├── recruiter/
│   │   │   │   ├── CompanyProfilePage.jsx
│   │   │   │   ├── CreateJobPage.jsx
│   │   │   │   ├── ManageJobsPage.jsx
│   │   │   │   ├── RecruiterDashboard.jsx
│   │   │   │   └── ViewApplicantsPage.jsx
│   │   │   ├── AboutPage.jsx
│   │   │   ├── BrowseJobsPage.jsx
│   │   │   ├── CandidateRegisterPage.jsx
│   │   │   ├── ContactPage.jsx
│   │   │   ├── HomePage.jsx
│   │   │   ├── JobDetailsPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── NotFoundPage.jsx
│   │   │   └── RecruiterRegisterPage.jsx
│   │   ├── utils/
│   │   │   └── constants.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── docs/
│   └── screenshots/
├── .gitignore
└── README.md
```

---

## Installation & Local Setup

### Prerequisites
- **Node.js** (v18+ recommended)
- **MongoDB** running locally (`mongodb://127.0.0.1:27017`) or MongoDB Atlas URI

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```

Configure `backend/.env`:
```env
PORT=5055
MONGO_URI=mongodb://127.0.0.1:27017/jobconnect
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5180
MAX_FILE_SIZE=5242880
```

Seed the database with sample users, companies, jobs, and applications:
```bash
npm run seed
```

Start the backend server:
```bash
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The application will be available at:
- **Frontend:** `http://localhost:5180`
- **Backend API:** `http://localhost:5055/api`

---

## Demo Credentials (Seeded)

| Role | Email | Password |
| :--- | :--- | :--- |
| **Candidate** | `aarav.sharma@example.com` | `Candidate@123` |
| **Recruiter** | `recruiter@techpulse.in` | `Recruiter@123` |
| **Admin** | `admin@jobconnect.com` | `Admin@123` |

---

## API Overview

| Group | Endpoints |
| :--- | :--- |
| **Auth** | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me` |
| **Jobs** | `GET /api/jobs`, `GET /api/jobs/:id`, `POST /api/jobs`, `PUT /api/jobs/:id`, `DELETE /api/jobs/:id`, `GET /api/jobs/recruiter/my-jobs`, `GET /api/jobs/recruiter/stats` |
| **Applications** | `POST /api/applications/:jobId`, `GET /api/applications/my-applications`, `GET /api/applications/check/:jobId`, `DELETE /api/applications/:id`, `GET /api/applications/recruiter/all`, `GET /api/applications/job/:jobId`, `PATCH /api/applications/:id/status`, `GET /api/applications/:id/resume` |
| **Candidate** | `PUT /api/candidate/profile`, `POST /api/candidate/resume`, `GET /api/candidate/resume/download`, `GET /api/candidate/stats` |
| **Company** | `GET /api/companies/me`, `PUT /api/companies/me`, `GET /api/companies/:id` |
| **Admin** | `GET /api/admin/dashboard`, `GET /api/admin/users`, `PATCH /api/admin/users/:id/toggle-status`, `DELETE /api/admin/users/:id`, `GET /api/admin/jobs`, `DELETE /api/admin/jobs/:id` |
| **Stats** | `GET /api/stats/public` |

---

## Database Design

- **User**: Stores candidate, recruiter, and admin accounts, hashed passwords (`bcryptjs`), skills, experience, and extensible `resume` metadata (`local` storage provider).
- **Company**: Linked 1-to-1 with a recruiter (`unique` index on `recruiter`), storing industry, size, location, website, and description.
- **Job**: Linked to `Company` and `User` (recruiter), with text indexes on `title`, `companyName`, `skills`, and `location`, plus compound indexes on `status`, `category`, `jobType`, and `experience`.
- **Application**: Links `Job`, `Candidate`, and `Recruiter`, with a unique compound index `{ job: 1, candidate: 1 }` to prevent duplicate applications at the database level.

---

## Application Screenshots

### Homepage
![JobConnect Homepage](docs/screenshots/homepage.png)

### Browse Jobs
![Browse Jobs](docs/screenshots/jobs.png)

### Job Details
![Job Details](docs/screenshots/job-details.png)

### Login Page
![Login Page](docs/screenshots/login.png)

### Candidate Dashboard
![Candidate Dashboard](docs/screenshots/candidate-dashboard.png)

### Recruiter Dashboard
![Recruiter Dashboard](docs/screenshots/recruiter-dashboard.png)

### Create Job Page
![Create Job Page](docs/screenshots/create-job.png)

### Recruiter Applicants Page
![Recruiter Applicants Page](docs/screenshots/applicants.png)

### Admin Dashboard
![Admin Dashboard](docs/screenshots/admin-dashboard.png)

---

## Future Improvements
- Cloud object storage integration (AWS S3 / Cloudinary) for resume uploads using the extensible storage layer
- Email notifications for application status changes (Shortlisted / Hired)
- Saved/bookmarked jobs for candidates
- Real-time recruiter–candidate messaging via Socket.io

---

## Developer Information

**Designed & Developed by Shahil Kumar – Full-Stack MERN Stack Developer.**

- **Name:** Shahil Kumar
- **Role:** Full-Stack MERN Stack Developer
- **GitHub:** [https://github.com/kumarshahial-pixel](https://github.com/kumarshahial-pixel)
- **Email:** [kumarshahial@gmail.com](mailto:kumarshahial@gmail.com)
- **Mobile:** [7482933897](tel:7482933897)
