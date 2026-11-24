import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Check } from 'lucide-react';
import { LinkedInIcon } from './Icons';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [toast, setToast] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const fullSubject = encodeURIComponent(`[Portfolio Contact] ${formData.subject} - from ${formData.name}`);
    const bodyContent = encodeURIComponent(
      `Hello Jayshree,\n\n${formData.message}\n\nFrom: ${formData.name}\nEmail: ${formData.email}`
    );

    window.location.href = `mailto:patiljayashree208@gmail.com?subject=${fullSubject}&body=${bodyContent}`;
    setToast(true);
    setTimeout(() => setToast(false), 4000);
  };

  return (
    <section id="contact" className="space-y-6 pt-6 relative">
      <div className="flex items-center gap-2">
        <span className="text-xs font-mono font-semibold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase">06 // Contact</span>
        <div className="h-px bg-slate-200 dark:bg-dark-border flex-1"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Contact Information */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Let's connect and build together.</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            I am currently open to full-time Backend Developer / Laravel Developer positions. Whether you have a project in mind, want to discuss an open role, or just want to say hi, my inbox is always open!
          </p>

          <div className="space-y-3 pt-2">
            {/* Email */}
            <a href="mailto:patiljayashree208@gmail.com" className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border hover:border-indigo-400 dark:hover:border-indigo-500 transition group shadow-xs">
              <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="truncate">
                <div className="text-xs text-slate-400 font-mono">Email Address</div>
                <div className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition truncate">
                  patiljayashree208@gmail.com
                </div>
              </div>
            </a>

            {/* Phone */}
            <a href="tel:+919726936541" className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border hover:border-indigo-400 dark:hover:border-indigo-500 transition group shadow-xs">
              <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs text-slate-400 font-mono">Phone Number</div>
                <div className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition">
                  +91 9726936541
                </div>
              </div>
            </a>

            {/* Location */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border shadow-xs">
              <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs text-slate-400 font-mono">Location</div>
                <div className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                  Surat, Gujarat, India
                </div>
              </div>
            </div>

            {/* LinkedIn */}
            <a href="https://linkedin.com/in/jayshree-patil-a52918283" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border hover:border-blue-400 dark:hover:border-blue-500 transition group shadow-xs">
              <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                <LinkedInIcon className="w-4 h-4" />
              </div>
              <div className="truncate">
                <div className="text-xs text-slate-400 font-mono">LinkedIn Profile</div>
                <div className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition truncate">
                  linkedin.com/in/jayshree-patil-a52918283
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Quick Message Form */}
        <div className="lg:col-span-3 p-6 sm:p-8 rounded-2xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Send a Direct Message</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">Fill in your details and click send — it will open in your email client ready to transmit.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-xs font-mono text-slate-600 dark:text-slate-300 mb-1">Your Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-dark-border text-slate-900 dark:text-white focus:outline-hidden focus:border-indigo-500 transition"
                />
              </div>
              <div>
                <label htmlFor="sender-email" className="block text-xs font-mono text-slate-600 dark:text-slate-300 mb-1">Your Email</label>
                <input
                  type="email"
                  id="sender-email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@company.com"
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-dark-border text-slate-900 dark:text-white focus:outline-hidden focus:border-indigo-500 transition"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-xs font-mono text-slate-600 dark:text-slate-300 mb-1">Subject</label>
              <input
                type="text"
                id="subject"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Backend Developer Opportunity"
                className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-dark-border text-slate-900 dark:text-white focus:outline-hidden focus:border-indigo-500 transition"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-mono text-slate-600 dark:text-slate-300 mb-1">Message</label>
              <textarea
                id="message"
                rows="4"
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Hi Jayshree, we were impressed by your Laravel & API background..."
                className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-dark-border text-slate-900 dark:text-white focus:outline-hidden focus:border-indigo-500 transition resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition shadow-sm flex items-center justify-center gap-2 hover:shadow hover:shadow-indigo-500/25 cursor-pointer"
            >
              <span>Send Message</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

      {/* Toast popup */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-medium shadow-xl border border-slate-800 dark:border-slate-200 animate-bounce">
          <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
          <span>Opening email client...</span>
        </div>
      )}
    </section>
  );
}
