import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-dark-border mt-20 py-8 bg-white/50 dark:bg-dark-bg/60 text-center text-xs text-slate-500 dark:text-slate-400">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-800 dark:text-slate-200">Jayshree Patil</span>
          <span>•</span>
          <span>Backend & Laravel Developer</span>
        </div>
        <div>
          Built with React & Tailwind CSS • Linear Style • Surat, Gujarat
        </div>
        <a href="#hero" className="hover:text-indigo-600 dark:hover:text-white transition flex items-center gap-1">
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
}
