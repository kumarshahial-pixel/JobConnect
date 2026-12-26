import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <p className="text-7xl font-extrabold text-indigo-600">404</p>
      <h1 className="mt-4 text-3xl font-extrabold text-slate-900">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-600">
        The page you are looking for might have been moved, removed, or does not
        exist.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl gradient-navy-indigo px-5 py-3 text-sm font-semibold text-white"
        >
          <Home className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Search className="h-4 w-4" />
          Browse Jobs
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
