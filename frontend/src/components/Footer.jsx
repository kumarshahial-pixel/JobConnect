import { Link } from 'react-router-dom';
import { Briefcase, Github, Mail, Phone } from 'lucide-react';
import { DEVELOPER_INFO } from '../utils/constants';

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <Briefcase className="h-5 w-5" />
              </div>
              <span className="text-xl font-extrabold text-white">
                Job<span className="text-indigo-400">Connect</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Connecting ambitious talent with forward-thinking companies. Built
              for speed, transparency, and career growth.
            </p>
          </div>

          {/* For Candidates */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              For Candidates
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/jobs" className="hover:text-indigo-400 transition">
                  Browse All Jobs
                </Link>
              </li>
              <li>
                <Link
                  to="/register/candidate"
                  className="hover:text-indigo-400 transition"
                >
                  Create Candidate Account
                </Link>
              </li>
              <li>
                <Link
                  to="/candidate/dashboard"
                  className="hover:text-indigo-400 transition"
                >
                  Candidate Dashboard
                </Link>
              </li>
              <li>
                <Link
                  to="/candidate/applications"
                  className="hover:text-indigo-400 transition"
                >
                  Track Applications
                </Link>
              </li>
            </ul>
          </div>

          {/* For Recruiters */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              For Recruiters
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/register/recruiter"
                  className="hover:text-indigo-400 transition"
                >
                  Recruiter Registration
                </Link>
              </li>
              <li>
                <Link
                  to="/recruiter/create-job"
                  className="hover:text-indigo-400 transition"
                >
                  Post a Job
                </Link>
              </li>
              <li>
                <Link
                  to="/recruiter/dashboard"
                  className="hover:text-indigo-400 transition"
                >
                  Recruiter Dashboard
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-indigo-400 transition">
                  About JobConnect
                </Link>
              </li>
            </ul>
          </div>

          {/* Developer Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Developer Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={DEVELOPER_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-indigo-400 transition"
                >
                  <Github className="h-4 w-4 text-indigo-400" />
                  github.com/kumarshahial-pixel
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${DEVELOPER_INFO.email}`}
                  className="inline-flex items-center gap-2 hover:text-indigo-400 transition"
                >
                  <Mail className="h-4 w-4 text-indigo-400" />
                  {DEVELOPER_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${DEVELOPER_INFO.mobile}`}
                  className="inline-flex items-center gap-2 hover:text-indigo-400 transition"
                >
                  <Phone className="h-4 w-4 text-indigo-400" />
                  {DEVELOPER_INFO.mobile}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} JobConnect. All rights reserved.</p>
          <p className="font-medium text-slate-300">
            {DEVELOPER_INFO.attribution}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
