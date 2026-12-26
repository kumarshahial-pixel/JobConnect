import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Download, Mail, MapPin, FileText, Filter } from 'lucide-react';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import { recruiterNavItems } from './RecruiterDashboard';
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';
import EmptyState from '../../components/EmptyState';
import { formatDate } from '../../utils/constants';

const APPLICATION_STATUSES = ['Pending', 'Shortlisted', 'Rejected', 'Hired'];

const ViewApplicantsPage = () => {
  const [searchParams] = useSearchParams();
  const initialJobId = searchParams.get('jobId') || 'All';

  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(initialJobId);
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [loading, setLoading] = useState(true);

  const fetchApplicants = async () => {
    setLoading(true);
    try {
      const [appsRes, jobsRes] = await Promise.all([
        api.get(
          `/applications/recruiter/all?jobId=${selectedJob}&status=${selectedStatus}`
        ),
        api.get('/jobs/recruiter/my-jobs'),
      ]);
      setApplications(appsRes.data.applications || []);
      setJobs(jobsRes.data.jobs || []);
    } catch {
      toast.error('Failed to load applicants.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplicants();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedJob, selectedStatus]);

  const handleStatusChange = async (appId, newStatus) => {
    try {
      await api.patch(`/applications/${appId}/status`, { status: newStatus });
      setApplications((prev) =>
        prev.map((a) => (a._id === appId ? { ...a, status: newStatus } : a))
      );
      toast.success(`Applicant marked as ${newStatus}.`);
    } catch {
      toast.error('Failed to update status.');
    }
  };

  const handleDownloadResume = async (app) => {
    try {
      const response = await api.get(`/applications/${app._id}/resume`, {
        responseType: 'blob',
      });
      const filename =
        app.resumeSnapshot?.originalName ||
        app.candidate?.resume?.originalName ||
        `${app.candidate?.name || 'candidate'}_resume.pdf`;

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      toast.error(
        err.response?.data?.message || 'Resume unavailable for this applicant.'
      );
    }
  };

  return (
    <DashboardLayout
      title="View Applicants"
      subtitle="Review candidate profiles, download resumes, and update hiring statuses."
      navItems={recruiterNavItems}
    >
      {/* Filters */}
      <div className="mb-6 flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
          <Filter className="h-4 w-4 text-indigo-600" />
          Filter:
        </div>

        <select
          value={selectedJob}
          onChange={(e) => setSelectedJob(e.target.value)}
          className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none"
        >
          <option value="All">All Job Postings</option>
          {jobs.map((j) => (
            <option key={j._id} value={j._id}>
              {j.title}
            </option>
          ))}
        </select>

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none"
        >
          <option value="All">All Statuses</option>
          {APPLICATION_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <LoadingSpinner text="Loading applicants..." />
      ) : applications.length === 0 ? (
        <EmptyState
          title="No Applicants Found"
          description="No candidate applications match the selected filters yet."
        />
      ) : (
        <div className="space-y-4">
          {applications.map((app) => {
            const hasResume = Boolean(
              app.resumeSnapshot?.path || app.candidate?.resume?.path
            );
            return (
              <div
                key={app._id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-bold text-slate-900">
                        {app.candidate?.name}
                      </h3>
                      <StatusBadge status={app.status} />
                      <span className="rounded-lg bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                        {app.job?.title}
                      </span>
                    </div>

                    {app.candidate?.headline && (
                      <p className="text-sm font-medium text-slate-700">
                        {app.candidate.headline}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Mail className="h-3.5 w-3.5" />
                        {app.candidate?.email}
                      </span>
                      {app.candidate?.location && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {app.candidate.location}
                        </span>
                      )}
                      <span>Applied {formatDate(app.createdAt)}</span>
                    </div>

                    {app.candidate?.skills?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {app.candidate.skills.map((sk, idx) => (
                          <span
                            key={idx}
                            className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    )}

                    {app.coverLetter && (
                      <p className="mt-2 rounded-xl bg-slate-50 p-3 text-xs italic text-slate-600">
                        "{app.coverLetter}"
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 lg:flex-col lg:items-end">
                    <div className="flex items-center gap-2">
                      <label className="text-xs font-semibold text-slate-500">
                        Status:
                      </label>
                      <select
                        value={app.status}
                        onChange={(e) =>
                          handleStatusChange(app._id, e.target.value)
                        }
                        className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 focus:border-indigo-500 focus:outline-none"
                      >
                        {APPLICATION_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    {hasResume ? (
                      <button
                        type="button"
                        onClick={() => handleDownloadResume(app)}
                        className="inline-flex items-center gap-2 rounded-xl gradient-navy-indigo px-4 py-2 text-xs font-semibold text-white transition hover:opacity-95"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download Resume
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-400">
                        <FileText className="h-3.5 w-3.5" />
                        No Resume
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
};

export default ViewApplicantsPage;
