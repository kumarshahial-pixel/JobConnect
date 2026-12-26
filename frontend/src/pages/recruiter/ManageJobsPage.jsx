import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  PlusCircle,
  Edit3,
  Trash2,
  Users,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import { recruiterNavItems } from './RecruiterDashboard';
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';
import EmptyState from '../../components/EmptyState';
import { formatDate, formatSalary } from '../../utils/constants';

const ManageJobsPage = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyJobs = async () => {
    try {
      const { data } = await api.get('/jobs/recruiter/my-jobs');
      setJobs(data.jobs || []);
    } catch {
      toast.error('Failed to load your job postings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const handleToggleStatus = async (job) => {
    const newStatus = job.status === 'Active' ? 'Closed' : 'Active';
    try {
      await api.put(`/jobs/${job._id}`, { status: newStatus });
      setJobs((prev) =>
        prev.map((j) => (j._id === job._id ? { ...j, status: newStatus } : j))
      );
      toast.success(`Job marked as ${newStatus}.`);
    } catch {
      toast.error('Failed to update job status.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this job posting and its applications?')) {
      return;
    }
    try {
      await api.delete(`/jobs/${id}`);
      setJobs((prev) => prev.filter((j) => j._id !== id));
      toast.success('Job deleted.');
    } catch {
      toast.error('Failed to delete job.');
    }
  };

  return (
    <DashboardLayout
      title="Manage Jobs"
      subtitle="Edit, close, reopen, or delete your company's job postings."
      navItems={recruiterNavItems}
    >
      <div className="mb-5 flex justify-end">
        <Link
          to="/recruiter/create-job"
          className="inline-flex items-center gap-2 rounded-xl gradient-navy-indigo px-4 py-2.5 text-sm font-semibold text-white"
        >
          <PlusCircle className="h-4 w-4" />
          Post New Job
        </Link>
      </div>

      {loading ? (
        <LoadingSpinner text="Loading your jobs..." />
      ) : jobs.length === 0 ? (
        <EmptyState
          title="No Jobs Posted Yet"
          description="Create your first job listing to start receiving applications."
          action={
            <Link
              to="/recruiter/create-job"
              className="rounded-xl gradient-navy-indigo px-5 py-2.5 text-sm font-semibold text-white"
            >
              Post a Job
            </Link>
          }
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-4">Job Title</th>
                  <th className="px-6 py-4">Location & Type</th>
                  <th className="px-6 py-4">Salary</th>
                  <th className="px-6 py-4">Applicants</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {jobs.map((job) => (
                  <tr key={job._id} className="hover:bg-slate-50/70">
                    <td className="px-6 py-4">
                      <Link
                        to={`/jobs/${job._id}`}
                        className="font-bold text-slate-900 hover:text-indigo-700"
                      >
                        {job.title}
                      </Link>
                      <p className="text-xs text-slate-500">
                        Posted {formatDate(job.createdAt)}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      <p>{job.location}</p>
                      <p className="text-xs text-slate-400">{job.jobType}</p>
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-800">
                      {formatSalary(
                        job.salaryMin,
                        job.salaryMax,
                        job.salaryCurrency
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        to={`/recruiter/applicants?jobId=${job._id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 hover:bg-indigo-100"
                      >
                        <Users className="h-3.5 w-3.5" />
                        {job.applicantsCount || 0}
                      </Link>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={job.status} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(job)}
                          title={
                            job.status === 'Active' ? 'Close Job' : 'Reopen Job'
                          }
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
                        >
                          {job.status === 'Active' ? (
                            <ToggleRight className="h-4 w-4 text-emerald-600" />
                          ) : (
                            <ToggleLeft className="h-4 w-4 text-slate-400" />
                          )}
                        </button>
                        <Link
                          to={`/recruiter/edit-job/${job._id}`}
                          title="Edit Job"
                          className="rounded-lg border border-slate-200 p-2 text-indigo-600 hover:bg-indigo-50"
                        >
                          <Edit3 className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(job._id)}
                          title="Delete Job"
                          className="rounded-lg border border-rose-200 p-2 text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default ManageJobsPage;
