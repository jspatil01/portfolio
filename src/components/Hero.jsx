import React, { useState } from 'react';
import { ArrowDown, Mail, ExternalLink, FileText, Download, Check } from 'lucide-react';
import { LinkedInIcon } from './Icons';

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const email = 'patiljayashree208@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback
    }
  };

  return (
    <section id="hero" className="pt-6 md:pt-12">
      <div className="flex flex-col items-start gap-6 max-w-3xl">
        
        {/* Status Pill: Open for opportunities */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 shadow-sm animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Open to Backend & Laravel Developer Roles</span>
        </div>

        {/* Main Title & Bio */}
        <div className="space-y-3 animate-fade-in-up delay-100">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            Engineering Robust <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500">
              APIs & Cloud Backends.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal pt-2">
            Hi, I’m <strong className="text-slate-900 dark:text-white font-semibold">Jayshree Patil</strong> — a Backend Developer based in Surat, Gujarat. I specialize in building high-performance <span className="text-indigo-600 dark:text-indigo-400 font-medium">Laravel RESTful APIs</span>, designing scalable relational database schemas, integrating complex third-party services, and accelerating workflows with modern AI engineering.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2 animate-fade-in-up delay-200">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition shadow-sm hover:shadow hover:shadow-indigo-500/25 active:scale-95"
          >
            <span>View Projects</span>
            <ArrowDown className="w-4 h-4" />
          </a>

          <a
            href="/assets/Jayshree_Patil_Resume.pdf"
            download="Jayshree_Patil_Resume.pdf"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border hover:border-slate-300 dark:hover:border-slate-600 transition shadow-xs active:scale-95"
          >
            <FileText className="w-4 h-4 text-indigo-500" />
            <span>Resume (PDF)</span>
            <Download className="w-3.5 h-3.5 text-slate-400" />
          </a>
          
          <a
            href="https://linkedin.com/in/jayshree-patil-a52918283"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border hover:border-slate-300 dark:hover:border-slate-600 transition shadow-xs active:scale-95"
          >
            <LinkedInIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>LinkedIn</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>

          <button
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border hover:border-slate-300 dark:hover:border-slate-600 transition shadow-xs active:scale-95 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-500" />
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Email Copied!</span>
              </>
            ) : (
              <>
                <Mail className="w-4 h-4 text-indigo-500" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>

        {/* Key Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full pt-8 border-t border-slate-200 dark:border-dark-border/80 animate-fade-in-up delay-300">
          <div className="p-3.5 rounded-xl bg-white/60 dark:bg-dark-card/50 border border-slate-200/80 dark:border-dark-border card-hover">
            <div className="text-2xl font-bold text-slate-900 dark:text-white font-mono">2+ Yrs</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Commercial Exp.</div>
          </div>
          <div className="p-3.5 rounded-xl bg-white/60 dark:bg-dark-card/50 border border-slate-200/80 dark:border-dark-border card-hover">
            <div className="text-2xl font-bold text-slate-900 dark:text-white font-mono">5+</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Production Projects</div>
          </div>
          <div className="p-3.5 rounded-xl bg-white/60 dark:bg-dark-card/50 border border-slate-200/80 dark:border-dark-border card-hover">
            <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 font-mono">9.09</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">BE CGPA (GTU)</div>
          </div>
          <div className="p-3.5 rounded-xl bg-white/60 dark:bg-dark-card/50 border border-slate-200/80 dark:border-dark-border card-hover">
            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 font-mono">Laravel</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">REST API Specialist</div>
          </div>
        </div>

      </div>
    </section>
  );
}
