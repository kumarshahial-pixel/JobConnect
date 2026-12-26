import { Github, Mail, Phone, Code2, ExternalLink } from 'lucide-react';
import { DEVELOPER_INFO } from '../utils/constants';

const DeveloperCard = () => {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-indigo-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl">
      <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-indigo-50 opacity-70 transition-transform duration-300 group-hover:scale-125" />
      <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-5">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl gradient-navy-indigo text-2xl font-extrabold text-white shadow-md">
            SK
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              <Code2 className="h-3.5 w-3.5" />
              Project Architect
            </span>
            <h3 className="mt-2 text-2xl font-bold text-slate-900">
              {DEVELOPER_INFO.name}
            </h3>
            <p className="text-sm font-medium text-indigo-700">
              {DEVELOPER_INFO.role}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={DEVELOPER_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-slate-800 hover:shadow-md"
          >
            <Github className="h-4 w-4" />
            GitHub
            <ExternalLink className="h-3.5 w-3.5 opacity-75" />
          </a>

          <a
            href={`mailto:${DEVELOPER_INFO.email}`}
            className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-800 transition-all hover:bg-indigo-100"
          >
            <Mail className="h-4 w-4" />
            {DEVELOPER_INFO.email}
          </a>

          <a
            href={`tel:${DEVELOPER_INFO.mobile}`}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:border-indigo-300 hover:bg-slate-50"
          >
            <Phone className="h-4 w-4 text-indigo-600" />
            {DEVELOPER_INFO.mobile}
          </a>
        </div>
      </div>
    </div>
  );
};

export default DeveloperCard;
