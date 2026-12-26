import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Save, Briefcase } from 'lucide-react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import DashboardLayout from '../../components/DashboardLayout';
import { recruiterNavItems } from './RecruiterDashboard';
import {
  JOB_CATEGORIES,
  JOB_TYPES,
  EXPERIENCE_LEVELS,
} from '../../utils/constants';
import LoadingSpinner from '../../components/LoadingSpinner';

const CreateJobPage = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { user } = useAuth();

  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    title: '',
    companyName: user?.company?.name || '',
    location: user?.company?.location || '',
    category: JOB_CATEGORIES[0],
    jobType: JOB_TYPES[0],
    experience: EXPERIENCE_LEVELS[1],
    salaryMin: '',
    salaryMax: '',
    salaryCurrency: 'INR',
    skills: '',
    description: '',
    requirements: '',
    responsibilities: '',
    status: 'Active',
    featured: false,
  });

  useEffect(() => {
    if (!isEdit) return;
    const loadJob = async () => {
      try {
        const { data } = await api.get(`/jobs/${id}`);
        const j = data.job;
        setForm({
          title: j.title || '',
          companyName: j.companyName || '',
          location: j.location || '',
          category: j.category || JOB_CATEGORIES[0],
          jobType: j.jobType || JOB_TYPES[0],
          experience: j.experience || EXPERIENCE_LEVELS[1],
          salaryMin: j.salaryMin ?? '',
          salaryMax: j.salaryMax ?? '',
          salaryCurrency: j.salaryCurrency || 'INR',
          skills: Array.isArray(j.skills) ? j.skills.join(', ') : '',
          description: j.description || '',
          requirements: Array.isArray(j.requirements)
            ? j.requirements.join('\n')
            : '',
          responsibilities: Array.isArray(j.responsibilities)
            ? j.responsibilities.join('\n')
            : '',
          status: j.status || 'Active',
          featured: Boolean(j.featured),
        });
      } catch {
        toast.error('Failed to load job details.');
      } finally {
        setLoading(false);
      }
    };
    loadJob();
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (isEdit) {
        await api.put(`/jobs/${id}`, form);
        toast.success('Job posting updated successfully!');
      } else {
        await api.post('/jobs', form);
        toast.success('Job posted successfully!');
      }
      navigate('/recruiter/manage-jobs');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save job posting.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout
      title={isEdit ? 'Edit Job Posting' : 'Post a New Job'}
      subtitle="Provide clear role expectations, skills, and compensation."
      navItems={recruiterNavItems}
    >
      {loading ? (
        <LoadingSpinner text="Loading job details..." />
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-7 shadow-xs space-y-5"
        >
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <Briefcase className="h-5 w-5 text-indigo-600" />
            <h2 className="text-lg font-bold text-slate-900">
              {isEdit ? 'Update Job Details' : 'Job Specifications'}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Job Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Senior Full-Stack MERN Developer"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Company Name *
              </label>
              <input
                type="text"
                required
                value={form.companyName}
                onChange={(e) =>
                  setForm({ ...form, companyName: e.target.value })
                }
                placeholder="TechPulse Solutions"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Location *
              </label>
              <input
                type="text"
                required
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="Bengaluru, India or Remote"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Category *
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              >
                {JOB_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Job Type *
              </label>
              <select
                value={form.jobType}
                onChange={(e) => setForm({ ...form, jobType: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              >
                {JOB_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Experience Level *
              </label>
              <select
                value={form.experience}
                onChange={(e) =>
                  setForm({ ...form, experience: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              >
                {EXPERIENCE_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Minimum Annual Salary *
              </label>
              <input
                type="number"
                required
                min={0}
                value={form.salaryMin}
                onChange={(e) =>
                  setForm({ ...form, salaryMin: e.target.value })
                }
                placeholder="1200000"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Maximum Annual Salary *
              </label>
              <input
                type="number"
                required
                min={0}
                value={form.salaryMax}
                onChange={(e) =>
                  setForm({ ...form, salaryMax: e.target.value })
                }
                placeholder="2000000"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Currency
              </label>
              <select
                value={form.salaryCurrency}
                onChange={(e) =>
                  setForm({ ...form, salaryCurrency: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              >
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Status
              </label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              >
                <option value="Active">Active</option>
                <option value="Closed">Closed</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Required Skills (comma separated) *
            </label>
            <input
              type="text"
              required
              value={form.skills}
              onChange={(e) => setForm({ ...form, skills: e.target.value })}
              placeholder="React.js, Node.js, MongoDB, Express.js, Tailwind CSS"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Job Description *
            </label>
            <textarea
              rows={4}
              required
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Describe the role, team, and impact..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Requirements (one per line)
              </label>
              <textarea
                rows={4}
                value={form.requirements}
                onChange={(e) =>
                  setForm({ ...form, requirements: e.target.value })
                }
                placeholder="3+ years experience in React&#10;Strong REST API knowledge"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Responsibilities (one per line)
              </label>
              <textarea
                rows={4}
                value={form.responsibilities}
                onChange={(e) =>
                  setForm({ ...form, responsibilities: e.target.value })
                }
                placeholder="Build scalable frontend modules&#10;Collaborate with product & QA"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600"
            />
            Mark as Featured Job on Homepage
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl gradient-navy-indigo px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {submitting
              ? 'Saving...'
              : isEdit
              ? 'Update Job Posting'
              : 'Publish Job Posting'}
          </button>
        </form>
      )}
    </DashboardLayout>
  );
};

export default CreateJobPage;
