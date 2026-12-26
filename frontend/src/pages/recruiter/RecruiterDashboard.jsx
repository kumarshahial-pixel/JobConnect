import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  PlusCircle,
  Briefcase,
  Users,
  Building2,
  CheckCircle2,
  Award,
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
import { formatDate } from '../../utils/constants';

export const recruiterNavItems = [
  { to: '/recruiter/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/recruiter/create-job', label: 'Post a Job', icon: PlusCircle },
  { to: '/recruiter/manage-jobs', label: 'Manage Jobs', icon: Briefcase },
  { to: '/recruiter/applicants', label: 'View Applicants', icon: Users },
  { to: '/recruiter/company', label: 'Company Profile', icon: Building2 },
];

const RecruiterDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/jobs/recruiter/stats');
        setData(res.data);
      } catch (err) {
        console.error('Recruiter stats error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <DashboardLayout
      title="Recruiter Dashboard"
      subtitle="Monitor your job postings, applicant pipeline, and hiring metrics."
      navItems={recruiterNavItems}
    >
      {loading ? (
        <LoadingSpinner text="Loading recruiter analytics..." />
      ) : (
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Total Jobs Posted
                </span>
                <Briefcase className="h-5 w-5 text-indigo-600" />
              </div>
              <p className="mt-3 text-3xl font-extrabold text-slate-900">
                {data?.stats?.totalJobs ?? 0}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {data?.stats?.activeJobs ?? 0} active
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Total Applicants
                </span>
                <Users className="h-5 w-5 text-indigo-600" />
              </div>
              <p className="mt-3 text-3xl font-extrabold text-slate-900">
                {data?.stats?.totalApplicants ?? 0}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {data?.stats?.pending ?? 0} awaiting review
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
                  Hired Candidates
                </span>
                <Award className="h-5 w-5 text-emerald-600" />
              </div>
              <p className="mt-3 text-3xl font-extrabold text-slate-900">
                {data?.stats?.hired ?? 0}
              </p>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="text-base font-bold text-slate-900">
                Applicants per Job Posting
              </h2>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data?.jobApplicantChart || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="applicants" fill="#4f46e5" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="text-base font-bold text-slate-900">
                Pipeline Status Breakdown
              </h2>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data?.statusBreakdown || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#1e3a8a" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Recent Applicants */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">
                Recent Applicants
              </h2>
              <Link
                to="/recruiter/applicants"
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline"
              >
                Manage All Applicants <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                    <th className="py-3 pr-4">Candidate</th>
                    <th className="py-3 pr-4">Applied Role</th>
                    <th className="py-3 pr-4">Date</th>
                    <th className="py-3 pr-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {(data?.recentApplications || []).map((app) => (
                    <tr key={app._id} className="hover:bg-slate-50/60">
                      <td className="py-3.5 pr-4 font-semibold text-slate-900">
                        {app.candidate?.name || 'Candidate'}
                        <p className="text-xs font-normal text-slate-500">
                          {app.candidate?.email}
                        </p>
                      </td>
                      <td className="py-3.5 pr-4 text-slate-700">
                        {app.job?.title || '—'}
                      </td>
                      <td className="py-3.5 pr-4 text-slate-500">
                        {formatDate(app.createdAt)}
                      </td>
                      <td className="py-3.5 pr-4">
                        <StatusBadge status={app.status} />
                      </td>
                    </tr>
                  ))}
                  {!data?.recentApplications?.length && (
                    <tr>
                      <td colSpan={4} className="py-6 text-center text-slate-500">
                        No applicants yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default RecruiterDashboard;
