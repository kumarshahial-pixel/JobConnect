import { useState } from 'react';
import toast from 'react-hot-toast';
import { Mail, Phone, Github, Send, MapPin } from 'lucide-react';
import { DEVELOPER_INFO } from '../utils/constants';

const ContactPage = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Thank you for reaching out! Your message has been received.');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-slate-50 py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Contact JobConnect
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600">
            Have questions about hiring, candidate accounts, or collaboration?
            Send a message or connect directly with the developer.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Contact Info */}
          <div className="rounded-2xl gradient-navy-indigo p-8 text-white shadow-lg">
            <h2 className="text-xl font-bold">Direct Contact</h2>
            <p className="mt-2 text-sm text-indigo-100">
              Reach out to {DEVELOPER_INFO.name} ({DEVELOPER_INFO.role}) for
              technical support or inquiries.
            </p>

            <div className="mt-8 space-y-5 text-sm">
              <a
                href={`mailto:${DEVELOPER_INFO.email}`}
                className="flex items-center gap-3 hover:text-indigo-200"
              >
                <Mail className="h-5 w-5 text-indigo-300" />
                <span>{DEVELOPER_INFO.email}</span>
              </a>
              <a
                href={`tel:${DEVELOPER_INFO.mobile}`}
                className="flex items-center gap-3 hover:text-indigo-200"
              >
                <Phone className="h-5 w-5 text-indigo-300" />
                <span>{DEVELOPER_INFO.mobile}</span>
              </a>
              <a
                href={DEVELOPER_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-indigo-200"
              >
                <Github className="h-5 w-5 text-indigo-300" />
                <span>github.com/kumarshahial-pixel</span>
              </a>
              <div className="flex items-center gap-3 text-indigo-100">
                <MapPin className="h-5 w-5 text-indigo-300" />
                <span>India (Remote & On-Site)</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs lg:col-span-2"
          >
            <h2 className="text-xl font-bold text-slate-900">Send a Message</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Subject *
              </label>
              <input
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="How can we help?"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Message *
              </label>
              <textarea
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your message here..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex items-center gap-2 rounded-xl gradient-navy-indigo px-6 py-3 text-sm font-semibold text-white transition hover:opacity-95"
            >
              <Send className="h-4 w-4" />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
