import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Lock, Mail, LogIn, Briefcase } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const performLogin = async (loginEmail, loginPassword) => {
    setSubmitting(true);
    try {
      const { data } = await api.post('/auth/login', {
        email: loginEmail,
        password: loginPassword,
      });
      login(data.token, data.user);
      toast.success(`Welcome back, ${data.user.name}!`);

      if (data.user.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (data.user.role === 'recruiter') {
        navigate('/recruiter/dashboard');
      } else {
        navigate('/candidate/dashboard');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid login credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    performLogin(email, password);
  };

  return (
    <div className="flex min-h-[85vh] items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl gradient-navy-indigo text-white shadow-sm">
            <Briefcase className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
            Sign in to JobConnect
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Access your Candidate, Recruiter, or Admin dashboard.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Email Address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl gradient-navy-indigo py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:opacity-60"
          >
            <LogIn className="h-4 w-4" />
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Quick Demo Accounts */}
        <div className="mt-6 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-800">
            Quick Demo Login
          </p>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() =>
                performLogin('aarav.sharma@example.com', 'Candidate@123')
              }
              className="rounded-lg border border-indigo-200 bg-white px-2 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
            >
              Candidate
            </button>
            <button
              type="button"
              onClick={() =>
                performLogin('recruiter@techpulse.in', 'Recruiter@123')
              }
              className="rounded-lg border border-indigo-200 bg-white px-2 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
            >
              Recruiter
            </button>
            <button
              type="button"
              onClick={() => performLogin('admin@jobconnect.com', 'Admin@123')}
              className="rounded-lg border border-indigo-200 bg-white px-2 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
            >
              Admin
            </button>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-slate-600">
          New to JobConnect?{' '}
          <Link
            to="/register/candidate"
            className="font-semibold text-indigo-700 hover:underline"
          >
            Register as Candidate
          </Link>{' '}
          or{' '}
          <Link
            to="/register/recruiter"
            className="font-semibold text-indigo-700 hover:underline"
          >
            Recruiter
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
