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
      <div className="flex flex-col items-start gap-6 max-w-4xl">
        
        {/* Status Pill: Open for opportunities */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 shadow-sm animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Open to Backend & Laravel Developer Roles</span>
        </div>

        {/* Main Editorial Title & Bio */}
        <div className="space-y-4 animate-fade-in-up delay-100">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-paper-ink dark:text-carbon-ink leading-[1.15]">
            Engineering Robust <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-copper-600 via-amber-600 to-copper-400 dark:from-copper-400 dark:via-amber-300 dark:to-copper-300">
              APIs &amp; Cloud Backends.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-paper-muted dark:text-carbon-muted leading-relaxed font-normal pt-1 max-w-3xl">
            Hi, I’m <strong className="text-paper-ink dark:text-carbon-ink font-semibold">Jayshree Patil</strong> — a Backend Developer based in Surat, Gujarat. I specialize in building high-performance <span className="text-copper-600 dark:text-copper-400 font-medium">Laravel RESTful APIs</span>, designing scalable relational database schemas, integrating complex third-party services, and accelerating workflows with modern AI engineering.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2 animate-fade-in-up delay-200">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-copper-600 hover:bg-copper-700 dark:bg-copper-500 dark:hover:bg-copper-600 transition shadow-sm hover:shadow hover:shadow-copper-500/25 active:scale-95"
          >
            <span>View Projects</span>
            <ArrowDown className="w-4 h-4" />
          </a>

          <a
            href="/assets/Jayshree_Patil_Resume.pdf"
            download="Jayshree_Patil_Resume.pdf"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-paper-ink dark:text-carbon-ink bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border hover:border-copper-400 dark:hover:border-copper-500/70 transition shadow-xs active:scale-95"
          >
            <FileText className="w-4 h-4 text-copper-500" />
            <span>Resume (PDF)</span>
            <Download className="w-3.5 h-3.5 text-paper-muted dark:text-carbon-muted" />
          </a>
          
          <a
            href="https://linkedin.com/in/jayshree-patil-a52918283"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-paper-ink dark:text-carbon-ink bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border hover:border-copper-400 dark:hover:border-copper-500/70 transition shadow-xs active:scale-95"
          >
            <LinkedInIcon className="w-4 h-4 text-copper-600 dark:text-copper-400" />
            <span>LinkedIn</span>
            <ExternalLink className="w-3 h-3 text-paper-muted dark:text-carbon-muted" />
          </a>

          <button
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-paper-ink dark:text-carbon-ink bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border hover:border-copper-400 dark:hover:border-copper-500/70 transition shadow-xs active:scale-95 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-500" />
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Email Copied!</span>
              </>
            ) : (
              <>
                <Mail className="w-4 h-4 text-copper-500" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>

        {/* Key Metrics Bento Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full pt-8 border-t border-paper-border dark:border-carbon-border animate-fade-in-up delay-300">
          <div className="p-4 rounded-2xl bg-paper-card/85 dark:bg-carbon-card/80 border border-paper-border dark:border-carbon-border card-hover relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-copper-500/80 to-transparent"></div>
            <div className="text-2xl font-bold text-paper-ink dark:text-carbon-ink font-mono">2+ Yrs</div>
            <div className="text-xs text-paper-muted dark:text-carbon-muted mt-1">Commercial Exp.</div>
          </div>
          <div className="p-4 rounded-2xl bg-paper-card/85 dark:bg-carbon-card/80 border border-paper-border dark:border-carbon-border card-hover relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-amber-500/80 to-transparent"></div>
            <div className="text-2xl font-bold text-paper-ink dark:text-carbon-ink font-mono">5+</div>
            <div className="text-xs text-paper-muted dark:text-carbon-muted mt-1">Production Projects</div>
          </div>
          <div className="p-4 rounded-2xl bg-paper-card/85 dark:bg-carbon-card/80 border border-paper-border dark:border-carbon-border card-hover relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-copper-400/80 to-transparent"></div>
            <div className="text-2xl font-bold text-copper-600 dark:text-copper-400 font-mono">9.09</div>
            <div className="text-xs text-paper-muted dark:text-carbon-muted mt-1">BE CGPA (GTU)</div>
          </div>
          <div className="p-4 rounded-2xl bg-paper-card/85 dark:bg-carbon-card/80 border border-paper-border dark:border-carbon-border card-hover relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-emerald-500/80 to-transparent"></div>
            <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-400 font-mono">Laravel</div>
            <div className="text-xs text-paper-muted dark:text-carbon-muted mt-1">REST API Specialist</div>
          </div>
        </div>

      </div>
    </section>
  );
}
