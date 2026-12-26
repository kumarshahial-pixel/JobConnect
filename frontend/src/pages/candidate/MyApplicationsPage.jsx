import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Trash2, ExternalLink, MapPin, Briefcase } from 'lucide-react';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import { candidateNavItems } from './CandidateDashboard';
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';
import EmptyState from '../../components/EmptyState';
import { formatDate, formatSalary } from '../../utils/constants';

const MyApplicationsPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    try {
      const { data } = await api.get('/applications/my-applications');
      setApplications(data.applications || []);
    } catch {
      toast.error('Failed to load your applications.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleWithdraw = async (id) => {
    try {
      await api.delete(`/applications/${id}`);
      toast.success('Application withdrawn.');
      setApplications((prev) => prev.filter((a) => a._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not withdraw application.');
    }
  };

  return (
    <DashboardLayout
      title="My Applications"
      subtitle="Track the status of every job you have applied to."
      navItems={candidateNavItems}
    >
      {loading ? (
        <LoadingSpinner text="Loading your application history..." />
      ) : applications.length === 0 ? (
        <EmptyState
          title="No Applications Yet"
          description="Browse open roles and apply to start tracking your progress here."
          action={
            <Link
              to="/jobs"
              className="rounded-xl gradient-navy-indigo px-5 py-2.5 text-sm font-semibold text-white"
            >
              Browse Jobs
            </Link>
          }
        />
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <div
              key={app._id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-lg font-bold text-slate-900">
                    {app.job?.title || 'Job Unavailable'}
                  </h3>
                  <StatusBadge status={app.status} />
                </div>

                <p className="text-sm font-semibold text-indigo-700">
                  {app.job?.companyName}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                  {app.job?.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {app.job.location}
                    </span>
                  )}
                  {app.job?.jobType && (
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="h-3.5 w-3.5" />
                      {app.job.jobType}
                    </span>
                  )}
                  {app.job && (
                    <span className="font-semibold text-slate-700">
                      {formatSalary(
                        app.job.salaryMin,
                        app.job.salaryMax,
                        app.job.salaryCurrency
                      )}
                    </span>
                  )}
                  <span>Applied on {formatDate(app.createdAt)}</span>
                </div>

                {app.coverLetter && (
                  <p className="mt-2 line-clamp-2 max-w-2xl text-xs italic text-slate-500">
                    "{app.coverLetter}"
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                {app.job && (
                  <Link
                    to={`/jobs/${app.job._id}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    View Job <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                )}

                {app.status !== 'Hired' && (
                  <button
                    type="button"
                    onClick={() => handleWithdraw(app._id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Withdraw
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};

export default MyApplicationsPage;
