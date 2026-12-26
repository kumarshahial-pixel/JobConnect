import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  UserCircle,
  FileText,
  Briefcase,
  CheckCircle2,
  Clock,
  Award,
  Search,
  ArrowRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';
import EmptyState from '../../components/EmptyState';
import { formatDate } from '../../utils/constants';

export const candidateNavItems = [
  { to: '/candidate/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/candidate/profile', label: 'Profile & Resume', icon: UserCircle },
  { to: '/candidate/applications', label: 'My Applications', icon: FileText },
  { to: '/jobs', label: 'Browse Jobs', icon: Search },
];

const CandidateDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/candidate/stats');
        setData(res.data);
      } catch (err) {
        console.error('Candidate stats error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <DashboardLayout
      title="Candidate Dashboard"
      subtitle="Track your job applications, profile strength, and resume status."
      navItems={candidateNavItems}
    >
      {loading ? (
        <LoadingSpinner text="Loading your dashboard..." />
      ) : (
        <div className="space-y-6">
          {/* Stat Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Total Applications
                </span>
                <Briefcase className="h-5 w-5 text-indigo-600" />
              </div>
              <p className="mt-3 text-3xl font-extrabold text-slate-900">
                {data?.stats?.totalApplications ?? 0}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Pending Review
                </span>
                <Clock className="h-5 w-5 text-amber-500" />
              </div>
              <p className="mt-3 text-3xl font-extrabold text-slate-900">
                {data?.stats?.pending ?? 0}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Shortlisted
                </span>
                <CheckCircle2 className="h-5 w-5 text-indigo-600" />
              </div>
              <p className="mt-3 text-3xl font-extrabold text-slate-900">
                {data?.stats?.shortlisted ?? 0}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Hired
                </span>
                <Award className="h-5 w-5 text-emerald-600" />
              </div>
              <p className="mt-3 text-3xl font-extrabold text-slate-900">
                {data?.stats?.hired ?? 0}
              </p>
            </div>
          </div>

          {/* Chart & Profile Strength */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-2">
              <h2 className="text-base font-bold text-slate-900">
                Application Status Overview
              </h2>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data?.statusBreakdown || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#4f46e5" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Profile & Resume Readiness
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Complete your profile to stand out to recruiters.
                </p>

                <div className="mt-6">
                  <div className="flex items-center justify-between text-sm font-semibold">
                    <span className="text-slate-700">Profile Completeness</span>
                    <span className="text-indigo-700">
                      {data?.stats?.profileCompleteness ?? 0}%
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full gradient-navy-indigo transition-all"
                      style={{
                        width: `${data?.stats?.profileCompleteness ?? 0}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
                  <span className="font-semibold text-slate-700">
                    Resume Status:
                  </span>{' '}
                  {data?.stats?.hasResume ? (
                    <span className="font-bold text-emerald-700">
                      Uploaded & Ready
                    </span>
                  ) : (
                    <span className="font-bold text-amber-700">
                      Not Uploaded Yet
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <Link
                  to="/candidate/profile"
                  className="rounded-xl gradient-navy-indigo py-2.5 text-center text-sm font-semibold text-white"
                >
                  Update Profile & Resume
                </Link>
                <Link
                  to="/jobs"
                  className="rounded-xl border border-indigo-200 bg-indigo-50 py-2.5 text-center text-sm font-semibold text-indigo-700"
                >
                  Explore More Jobs
                </Link>
              </div>
            </div>
          </div>

          {/* Recent Applications */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">
                Recent Applications
              </h2>
              <Link
                to="/candidate/applications"
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline"
              >
                View All <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {!data?.recentApplications?.length ? (
              <div className="mt-4">
                <EmptyState
                  title="No applications yet"
                  description="Start browsing open positions and submit your first application."
                  action={
                    <Link
                      to="/jobs"
                      className="rounded-xl gradient-navy-indigo px-4 py-2 text-sm font-semibold text-white"
                    >
                      Browse Jobs
                    </Link>
                  }
                />
              </div>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                      <th className="py-3 pr-4">Job Title</th>
                      <th className="py-3 pr-4">Company</th>
                      <th className="py-3 pr-4">Applied Date</th>
                      <th className="py-3 pr-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.recentApplications.map((app) => (
                      <tr key={app._id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 pr-4 font-semibold text-slate-900">
                          {app.job ? (
                            <Link
                              to={`/jobs/${app.job._id}`}
                              className="hover:text-indigo-700"
                            >
                              {app.job.title}
                            </Link>
                          ) : (
                            'Job Removed'
                          )}
                        </td>
                        <td className="py-3.5 pr-4 text-slate-600">
                          {app.job?.companyName || '—'}
                        </td>
                        <td className="py-3.5 pr-4 text-slate-500">
                          {formatDate(app.createdAt)}
                        </td>
                        <td className="py-3.5 pr-4">
                          <StatusBadge status={app.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default CandidateDashboard;
