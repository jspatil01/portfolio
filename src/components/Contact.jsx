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
      <div className="flex items-center gap-3">
        <span className="text-xs font-mono font-semibold tracking-wider text-copper-600 dark:text-copper-400 uppercase">06 // Contact</span>
        <div className="h-px bg-paper-border dark:bg-carbon-border flex-1"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Contact Information */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-paper-ink dark:text-carbon-ink tracking-tight">
            Let's connect and{' '}
            <span className="text-copper-600 dark:text-copper-400">build together.</span>
          </h2>
          <p className="text-sm text-paper-muted dark:text-carbon-muted leading-relaxed">
            I am currently open to full-time Backend Developer / Laravel Developer positions. Whether you have a project in mind, want to discuss an open role, or just want to say hi, my inbox is always open!
          </p>

          <div className="space-y-3 pt-2">
            {/* Email */}
            <a href="mailto:patiljayashree208@gmail.com" className="flex items-center gap-3 p-3 rounded-xl bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border hover:border-copper-400 dark:hover:border-copper-500 transition group shadow-xs card-hover">
              <div className="w-9 h-9 rounded-lg bg-copper-50 dark:bg-copper-900/30 text-copper-600 dark:text-copper-400 flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="truncate">
                <div className="text-xs text-paper-muted dark:text-carbon-muted font-mono">Email Address</div>
                <div className="text-xs sm:text-sm font-medium text-paper-ink dark:text-carbon-ink group-hover:text-copper-600 dark:group-hover:text-copper-400 transition truncate">
                  patiljayashree208@gmail.com
                </div>
              </div>
            </a>

            {/* Phone */}
            <a href="tel:+919726936541" className="flex items-center gap-3 p-3 rounded-xl bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border hover:border-emerald-500/70 transition group shadow-xs card-hover">
              <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs text-paper-muted dark:text-carbon-muted font-mono">Phone Number</div>
                <div className="text-xs sm:text-sm font-medium text-paper-ink dark:text-carbon-ink group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition">
                  +91 9726936541
                </div>
              </div>
            </a>

            {/* Location */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border shadow-xs">
              <div className="w-9 h-9 rounded-lg bg-paper-surface dark:bg-carbon-surface text-paper-muted dark:text-carbon-muted flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs text-paper-muted dark:text-carbon-muted font-mono">Location</div>
                <div className="text-xs sm:text-sm font-medium text-paper-ink dark:text-carbon-ink">
                  Surat, Gujarat, India
                </div>
              </div>
            </div>

            {/* LinkedIn */}
            <a href="https://linkedin.com/in/jayshree-patil-a52918283" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-xl bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border hover:border-copper-400 dark:hover:border-copper-500 transition group shadow-xs card-hover">
              <div className="w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0">
                <LinkedInIcon className="w-4 h-4" />
              </div>
              <div className="truncate">
                <div className="text-xs text-paper-muted dark:text-carbon-muted font-mono">LinkedIn Profile</div>
                <div className="text-xs sm:text-sm font-medium text-paper-ink dark:text-carbon-ink group-hover:text-copper-600 dark:group-hover:text-copper-400 transition truncate">
                  linkedin.com/in/jayshree-patil-a52918283
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Quick Message Form */}
        <div className="lg:col-span-3 p-6 sm:p-8 rounded-2xl bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border shadow-sm">
          <h3 className="text-lg font-bold text-paper-ink dark:text-carbon-ink mb-1">Send a Direct Message</h3>
          <p className="text-xs text-paper-muted dark:text-carbon-muted mb-6">Fill in your details and click send — it will open in your email client ready to transmit.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-xs font-mono text-paper-muted dark:text-carbon-muted mb-1">Your Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-paper-bg dark:bg-carbon-surface border border-paper-border dark:border-carbon-border text-paper-ink dark:text-carbon-ink focus:outline-none focus:border-copper-500 transition"
                />
              </div>
              <div>
                <label htmlFor="sender-email" className="block text-xs font-mono text-paper-muted dark:text-carbon-muted mb-1">Your Email</label>
                <input
                  type="email"
                  id="sender-email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-paper-bg dark:bg-carbon-surface border border-paper-border dark:border-carbon-border text-paper-ink dark:text-carbon-ink focus:outline-none focus:border-copper-500 transition"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-xs font-mono text-paper-muted dark:text-carbon-muted mb-1">Subject</label>
              <input
                type="text"
                id="subject"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Backend Developer Opportunity"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-paper-bg dark:bg-carbon-surface border border-paper-border dark:border-carbon-border text-paper-ink dark:text-carbon-ink focus:outline-none focus:border-copper-500 transition"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-mono text-paper-muted dark:text-carbon-muted mb-1">Message</label>
              <textarea
                id="message"
                rows="4"
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Hi Jayshree, we were impressed by your Laravel & API background..."
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-paper-bg dark:bg-carbon-surface border border-paper-border dark:border-carbon-border text-paper-ink dark:text-carbon-ink focus:outline-none focus:border-copper-500 transition resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-copper-600 hover:bg-copper-700 dark:bg-copper-500 dark:hover:bg-copper-600 transition shadow-sm flex items-center justify-center gap-2 hover:shadow hover:shadow-copper-500/25 active:scale-[0.99] cursor-pointer"
            >
              <span>Send Message</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

      {/* Toast popup */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-carbon-bg text-carbon-ink dark:bg-paper-bg dark:text-paper-ink text-xs font-medium shadow-xl border border-carbon-border dark:border-paper-border animate-bounce">
          <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
          <span>Opening email client...</span>
        </div>
      )}
    </section>
  );
}
