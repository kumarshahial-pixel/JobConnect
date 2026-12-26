import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Building2, Save } from 'lucide-react';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import { recruiterNavItems } from './RecruiterDashboard';
import LoadingSpinner from '../../components/LoadingSpinner';

const CompanyProfilePage = () => {
  const [form, setForm] = useState({
    name: '',
    industry: '',
    location: '',
    size: '11-50',
    website: '',
    foundedYear: '',
    description: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadCompany = async () => {
      try {
        const { data } = await api.get('/companies/me');
        if (data.company) {
          setForm({
            name: data.company.name || '',
            industry: data.company.industry || '',
            location: data.company.location || '',
            size: data.company.size || '11-50',
            website: data.company.website || '',
            foundedYear: data.company.foundedYear || '',
            description: data.company.description || '',
          });
        }
      } catch {
        toast.error('Failed to load company profile.');
      } finally {
        setLoading(false);
      }
    };
    loadCompany();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/companies/me', form);
      toast.success('Company profile saved!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save company.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardLayout
      title="Company Profile"
      subtitle="Manage your organization's public brand displayed on job postings."
      navItems={recruiterNavItems}
    >
      {loading ? (
        <LoadingSpinner text="Loading company profile..." />
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-7 shadow-xs space-y-5"
        >
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <Building2 className="h-5 w-5 text-indigo-600" />
            <h2 className="text-lg font-bold text-slate-900">
              Organization Details
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Company Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Industry
              </label>
              <input
                type="text"
                value={form.industry}
                onChange={(e) => setForm({ ...form, industry: e.target.value })}
                placeholder="Software & SaaS"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Headquarters Location *
              </label>
              <input
                type="text"
                required
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Company Size
              </label>
              <select
                value={form.size}
                onChange={(e) => setForm({ ...form, size: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              >
                {['1-10', '11-50', '51-200', '201-500', '500+'].map((sz) => (
                  <option key={sz} value={sz}>
                    {sz} employees
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Website URL
              </label>
              <input
                type="url"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                placeholder="https://company.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Founded Year
              </label>
              <input
                type="number"
                value={form.foundedYear}
                onChange={(e) =>
                  setForm({ ...form, foundedYear: e.target.value })
                }
                placeholder="2020"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Company Description
            </label>
            <textarea
              rows={5}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Tell candidates about your mission, culture, and products..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl gradient-navy-indigo px-6 py-3 text-sm font-semibold text-white transition hover:opacity-95 disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save Company Profile'}
          </button>
        </form>
      )}
    </DashboardLayout>
  );
};

export default CompanyProfilePage;
