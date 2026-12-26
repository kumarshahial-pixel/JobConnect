import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  Briefcase,
  Building2,
  Users,
  CheckCircle2,
  ArrowRight,
  Code2,
  BarChart3,
  Palette,
  Cloud,
  Megaphone,
  DollarSign,
  ShieldCheck,
  Zap,
  FileText,
  UserCheck,
  Layers,
} from 'lucide-react';
import api from '../api/axios';
import { JOB_CATEGORIES } from '../utils/constants';
import JobCard from '../components/JobCard';
import DeveloperCard from '../components/DeveloperCard';
import LoadingSpinner from '../components/LoadingSpinner';

const CATEGORY_ICONS = {
  'Software Development': Code2,
  'Data & Analytics': BarChart3,
  'Design & UI/UX': Palette,
  'DevOps & Cloud': Cloud,
  'Product Management': Layers,
  Marketing: Megaphone,
  Finance: DollarSign,
};

const HomePage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('All');

  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [latestJobs, setLatestJobs] = useState([]);
  const [publicStats, setPublicStats] = useState({
    activeJobs: 0,
    totalJobs: 0,
    totalCompanies: 0,
    totalCandidates: 0,
    totalApplications: 0,
  });
  const [categoryCounts, setCategoryCounts] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [featuredRes, latestRes, statsRes] = await Promise.all([
          api.get('/jobs?featured=true&limit=6'),
          api.get('/jobs?sort=newest&limit=6'),
          api.get('/stats/public'),
        ]);

        setFeaturedJobs(featuredRes.data.jobs || []);
        setLatestJobs(latestRes.data.jobs || []);
        if (statsRes.data.stats) {
          setPublicStats(statsRes.data.stats);
        }
        const countsMap = {};
        (statsRes.data.categories || []).forEach((c) => {
          countsMap[c.name] = c.count;
        });
        setCategoryCounts(countsMap);
      } catch (err) {
        console.error('Failed to load homepage data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadHomeData();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    if (location.trim()) params.set('location', location.trim());
    if (category && category !== 'All') params.set('category', category);
    navigate(`/jobs?${params.toString()}`);
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-100 gradient-subtle">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-4 py-1.5 text-xs font-semibold text-indigo-700 shadow-xs">
              <Zap className="h-3.5 w-3.5 text-indigo-600" />
              Trusted by Top Tech Companies & Growing Teams
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Find Your Dream Job Today
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Explore verified opportunities across engineering, design, product,
              data, and business. Upload your resume once, apply in seconds, and
              track every stage in real time.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/jobs"
                className="inline-flex items-center gap-2 rounded-xl gradient-navy-indigo px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:opacity-95"
              >
                Explore All Jobs
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/register/recruiter"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-xs transition hover:border-indigo-300 hover:bg-indigo-50/40"
              >
                Post a Job as Recruiter
              </Link>
            </div>
          </div>

          {/* Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto mt-12 max-w-5xl rounded-2xl border border-slate-200 bg-white p-3 shadow-lg sm:p-4"
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              <div className="relative md:col-span-4">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Job title, skill, or company..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="relative md:col-span-3">
                <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Location (e.g. Bengaluru)"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="relative md:col-span-3">
                <Briefcase className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
                >
                  <option value="All">All Categories</option>
                  {JOB_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="rounded-xl gradient-navy-indigo px-6 py-3 text-sm font-semibold text-white transition hover:opacity-95 md:col-span-2"
              >
                Search Jobs
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Real Database Statistics Section */}
      <section className="border-b border-slate-100 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 text-center">
              <Briefcase className="mx-auto h-7 w-7 text-indigo-600" />
              <p className="mt-3 text-3xl font-extrabold text-slate-900">
                {publicStats.activeJobs}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Active Jobs
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 text-center">
              <Building2 className="mx-auto h-7 w-7 text-indigo-600" />
              <p className="mt-3 text-3xl font-extrabold text-slate-900">
                {publicStats.totalCompanies}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Hiring Companies
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 text-center">
              <Users className="mx-auto h-7 w-7 text-indigo-600" />
              <p className="mt-3 text-3xl font-extrabold text-slate-900">
                {publicStats.totalCandidates}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Registered Candidates
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 text-center">
              <CheckCircle2 className="mx-auto h-7 w-7 text-indigo-600" />
              <p className="mt-3 text-3xl font-extrabold text-slate-900">
                {publicStats.totalApplications}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Applications Submitted
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Job Categories */}
      <section className="py-16 bg-slate-50/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Popular Job Categories
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Browse roles tailored to your domain expertise.
              </p>
            </div>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-900"
            >
              View all categories <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {JOB_CATEGORIES.slice(0, 8).map((cat) => {
              const IconComp = CATEGORY_ICONS[cat] || Briefcase;
              const count = categoryCounts[cat] || 0;
              return (
                <Link
                  key={cat}
                  to={`/jobs?category=${encodeURIComponent(cat)}`}
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                    <IconComp className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{cat}</h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">
                      {count} {count === 1 ? 'open role' : 'open roles'}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Featured Job Listings
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Hand-picked opportunities from verified employers.
              </p>
            </div>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-900"
            >
              Browse all jobs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner text="Loading featured jobs..." />
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredJobs.map((job) => (
                <JobCard key={job._id} job={job} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Latest Jobs */}
      <section className="py-16 bg-slate-50/60 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Latest Openings
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Freshly posted roles across India and remote teams.
              </p>
            </div>
            <Link
              to="/jobs?sort=newest"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-900"
            >
              See newest jobs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner text="Loading latest jobs..." />
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {latestJobs.map((job) => (
                <JobCard key={job._id} job={job} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How JobConnect Works */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              How JobConnect Works
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
              Three simple steps to land your next role or hire top talent.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-xs">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700">
                <UserCheck className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                1. Create Your Profile
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Sign up as a candidate or recruiter, add your skills or company
                details, and upload your resume in seconds.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-xs">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700">
                <Search className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                2. Discover & Apply
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Use smart filters by location, experience, salary, and job type
                to find roles that match your career goals.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-xs">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700">
                <FileText className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                3. Track & Get Hired
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Monitor real-time application updates from Pending to
                Shortlisted and Hired directly in your dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose JobConnect */}
      <section className="py-16 bg-slate-50/60 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Why Choose JobConnect?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Built with modern full-stack architecture to deliver a fast,
                secure, and transparent hiring experience for both job seekers
                and hiring teams.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900">
                      Role-Based Security & Protected Resumes
                    </h4>
                    <p className="mt-1 text-sm text-slate-600">
                      JWT authentication, encrypted passwords, and authorized-only
                      resume downloads protect candidate privacy.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                    <Zap className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900">
                      Real-Time Application Tracking
                    </h4>
                    <p className="mt-1 text-sm text-slate-600">
                      No more black-hole applications. See instant status updates
                      and analytics in dedicated dashboards.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900">
                      Actionable Hiring Analytics
                    </h4>
                    <p className="mt-1 text-sm text-slate-600">
                      Recruiters and admins get live charts and metrics powered
                      directly by MongoDB aggregations.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recruiter CTA Card */}
            <div className="rounded-3xl gradient-navy-indigo p-8 text-white shadow-xl sm:p-10">
              <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-100">
                For Employers & HR Teams
              </span>
              <h3 className="mt-4 text-2xl font-extrabold sm:text-3xl">
                Hiring Top Talent? Post Your Jobs on JobConnect
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-indigo-100">
                Create your company profile, publish detailed job listings,
                review applicant resumes securely, and manage your entire
                hiring pipeline from one clean dashboard.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/register/recruiter"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-indigo-50"
                >
                  Start Hiring Today
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Recruiter Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Developer Section */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Meet the Developer
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Architected and engineered end-to-end with the MERN Stack.
            </p>
          </div>
          <DeveloperCard />
        </div>
      </section>
    </div>
  );
};

export default HomePage;
