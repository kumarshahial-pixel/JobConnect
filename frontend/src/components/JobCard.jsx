import { Link } from 'react-router-dom';
import {
  MapPin,
  Clock,
  Briefcase,
  Building2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { formatSalary, formatDate } from '../utils/constants';

const JobCard = ({ job }) => {
  return (
    <div className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-lg">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 font-bold text-lg border border-indigo-100">
              {job.companyName?.charAt(0)?.toUpperCase() || <Building2 className="h-6 w-6" />}
            </div>
            <div>
              <p className="text-sm font-semibold text-indigo-700">
                {job.companyName}
              </p>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition-colors line-clamp-1">
                {job.title}
              </h3>
            </div>
          </div>

          {job.featured && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 border border-amber-200">
              <Sparkles className="h-3 w-3" />
              Featured
            </span>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-600">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-slate-400" />
            {job.location}
          </span>
          <span className="inline-flex items-center gap-1">
            <Briefcase className="h-3.5 w-3.5 text-slate-400" />
            {job.jobType}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            {job.experience}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {job.skills?.slice(0, 4).map((skill, idx) => (
            <span
              key={idx}
              className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
            >
              {skill}
            </span>
          ))}
          {job.skills?.length > 4 && (
            <span className="rounded-lg bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-500">
              +{job.skills.length - 4} more
            </span>
          )}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <div>
          <p className="text-sm font-bold text-slate-900">
            {formatSalary(job.salaryMin, job.salaryMax, job.salaryCurrency)}
          </p>
          <p className="text-[11px] text-slate-400">
            Posted {formatDate(job.createdAt)}
          </p>
        </div>

        <Link
          to={`/jobs/${job._id}`}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-600 hover:text-white"
        >
          View Details
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
};

export default JobCard;
