import { Link } from 'react-router-dom';
import { ShieldCheck, Layers, Users, Zap, ArrowRight } from 'lucide-react';
import DeveloperCard from '../components/DeveloperCard';

const AboutPage = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="gradient-subtle border-b border-slate-200 py-16">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-indigo-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-indigo-800">
            About JobConnect
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-slate-950 sm:text-5xl">
            Bridging Talent and Opportunity with Modern Engineering
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
            JobConnect is a full-stack MERN online job portal built to make
            hiring transparent, fast, and structured for candidates, recruiters,
            and platform administrators.
          </p>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Three Dedicated Roles
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Tailored workflows and dashboards for Candidates, Recruiters,
                and Platform Administrators.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Security First
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                JWT authentication, bcrypt password hashing, and role-verified
                resume downloads.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Layers className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Clean MERN Architecture
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Modular Express REST APIs, indexed MongoDB schemas, and a
                responsive React + Tailwind UI.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Live Analytics
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Real-time hiring funnel metrics and Recharts visualizations
                backed by MongoDB aggregations.
              </p>
            </div>
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 rounded-xl gradient-navy-indigo px-6 py-3 text-sm font-semibold text-white"
            >
              Explore Open Positions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Meet the Developer */}
      <section className="border-t border-slate-100 bg-slate-50/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Meet the Developer
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Designed & Developed by Shahil Kumar – Full-Stack MERN Stack Developer.
            </p>
          </div>
          <DeveloperCard />
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
