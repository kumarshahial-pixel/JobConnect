import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  MapPin,
  Briefcase,
  Clock,
  DollarSign,
  Building2,
  Globe,
  CheckCircle2,
  ArrowLeft,
  Calendar,
  Users,
  Send,
  FileText,
} from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { formatSalary, formatDate } from '../utils/constants';
import LoadingSpinner from '../components/LoadingSpinner';
import StatusBadge from '../components/StatusBadge';

const JobDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [alreadyApplied, setAlreadyApplied] = useState(false);
  const [existingApp, setExistingApp] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        const { data } = await api.get(`/jobs/${id}`);
        setJob(data.job);

        if (user && user.role === 'candidate') {
          const checkRes = await api.get(`/applications/check/${id}`);
          setAlreadyApplied(checkRes.data.applied);
          setExistingApp(checkRes.data.application);
        }
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to load job details');
      } finally {
        setLoading(false);
      }
    };

    fetchJobDetails();
  }, [id, user]);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login as a candidate to apply.');
      navigate('/login');
      return;
    }

    setApplying(true);
    try {
      const { data } = await api.post(`/applications/${id}`, { coverLetter });
      toast.success('Application submitted successfully!');
      setAlreadyApplied(true);
      setExistingApp(data.application);
      setJob((prev) => ({
        ...prev,
        applicantsCount: (prev.applicantsCount || 0) + 1,
      }));
    } catch (err) {
      toast.error(
        err.response?.data?.message || 'Could not submit application.'
      );
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 py-12">
        <LoadingSpinner text="Loading job details..." />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-slate-50 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Job Not Found</h2>
        <Link
          to="/jobs"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Browse Jobs
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left Main Content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Header Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl gradient-navy-indigo text-2xl font-extrabold text-white">
                    {job.companyName?.charAt(0)?.toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm font-bold text-indigo-700">
                        {job.companyName}
                      </span>
                      <StatusBadge status={job.status} />
                    </div>
                    <h1 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                      {job.title}
                    </h1>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-4">
                <div className="flex items-center gap-2.5 text-sm text-slate-600">
                  <MapPin className="h-4 w-4 text-indigo-600" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-600">
                  <Briefcase className="h-4 w-4 text-indigo-600" />
                  <span>{job.jobType}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-600">
                  <Clock className="h-4 w-4 text-indigo-600" />
                  <span>{job.experience}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
                  <DollarSign className="h-4 w-4 text-indigo-600" />
                  <span>
                    {formatSalary(job.salaryMin, job.salaryMax, job.salaryCurrency)}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  Posted on {formatDate(job.createdAt)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" />
                  {job.applicantsCount || 0} applicants
                </span>
                <span className="rounded-md bg-indigo-50 px-2.5 py-0.5 font-semibold text-indigo-700">
                  {job.category}
                </span>
              </div>
            </div>

            {/* Description & Details */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs space-y-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Job Description
                </h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                  {job.description}
                </p>
              </div>

              {job.responsibilities?.length > 0 && (
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Key Responsibilities
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {job.responsibilities.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-600"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {job.requirements?.length > 0 && (
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Requirements
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {job.requirements.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-600"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Required Skills
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {job.skills?.map((skill, idx) => (
                    <span
                      key={idx}
                      className="rounded-xl border border-indigo-100 bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar: Apply & Company Info */}
          <div className="space-y-6">
            {/* Apply Box */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">
                Apply for this Role
              </h3>

              {job.status !== 'Active' ? (
                <div className="mt-4 rounded-xl bg-slate-100 p-4 text-sm font-medium text-slate-600">
                  This job posting is currently closed and not accepting new
                  applications.
                </div>
              ) : !user ? (
                <div className="mt-4 space-y-3">
                  <p className="text-sm text-slate-600">
                    Sign in as a candidate to submit your application and attach
                    your resume.
                  </p>
                  <Link
                    to="/login"
                    className="block w-full rounded-xl gradient-navy-indigo py-3 text-center text-sm font-semibold text-white"
                  >
                    Login to Apply
                  </Link>
                  <Link
                    to="/register/candidate"
                    className="block w-full rounded-xl border border-indigo-200 bg-indigo-50 py-3 text-center text-sm font-semibold text-indigo-700"
                  >
                    Create Candidate Account
                  </Link>
                </div>
              ) : user.role !== 'candidate' ? (
                <div className="mt-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
                  Logged in as <strong className="capitalize">{user.role}</strong>.
                  Only candidate accounts can apply for jobs.
                </div>
              ) : alreadyApplied ? (
                <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                  <div className="flex items-center gap-2 font-bold text-emerald-800">
                    <CheckCircle2 className="h-5 w-5" />
                    Application Submitted
                  </div>
                  <p className="mt-1.5 text-xs text-emerald-700">
                    Current Status:{' '}
                    <strong>{existingApp?.status || 'Pending'}</strong>
                  </p>
                  <Link
                    to="/candidate/applications"
                    className="mt-3 inline-block text-xs font-bold text-indigo-700 underline"
                  >
                    View in My Applications →
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleApply} className="mt-4 space-y-4">
                  {user.resume?.originalName ? (
                    <div className="flex items-center gap-2.5 rounded-xl border border-indigo-100 bg-indigo-50/70 p-3 text-xs text-indigo-900">
                      <FileText className="h-4 w-4 shrink-0 text-indigo-600" />
                      <div className="truncate">
                        <span className="font-semibold">Attached Resume:</span>{' '}
                        {user.resume.originalName}
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
                      No resume uploaded yet.{' '}
                      <Link
                        to="/candidate/profile"
                        className="font-bold underline"
                      >
                        Upload your resume
                      </Link>{' '}
                      for a stronger application.
                    </div>
                  )}

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Cover Letter / Note (Optional)
                    </label>
                    <textarea
                      rows={4}
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                      placeholder="Briefly explain why you are a great fit for this position..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={applying}
                    className="flex w-full items-center justify-center gap-2 rounded-xl gradient-navy-indigo py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {applying ? 'Submitting...' : 'Submit Application'}
                  </button>
                </form>
              )}
            </div>

            {/* Company Overview */}
            {job.company && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-indigo-600" />
                  <h3 className="text-lg font-bold text-slate-900">
                    About {job.company.name}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {job.company.description ||
                    `${job.company.name} is hiring talented professionals in ${job.company.location}.`}
                </p>
                <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <p>
                    <span className="font-semibold text-slate-800">Industry:</span>{' '}
                    {job.company.industry || 'Technology'}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-800">
                      Company Size:
                    </span>{' '}
                    {job.company.size || '51-200'} employees
                  </p>
                  <p>
                    <span className="font-semibold text-slate-800">Location:</span>{' '}
                    {job.company.location}
                  </p>
                  {job.company.website && (
                    <a
                      href={job.company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-indigo-700 hover:underline"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Visit Company Website
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetailsPage;
