import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-paper-border dark:border-carbon-border mt-20 py-8 bg-paper-surface/60 dark:bg-carbon-bg/80 text-center text-xs text-paper-muted dark:text-carbon-muted">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-bold text-paper-ink dark:text-carbon-ink">Jayshree Patil</span>
          <span>•</span>
          <span>Backend &amp; Laravel Developer</span>
        </div>
        <div className="font-mono">
          Surat, Gujarat
        </div>
        <a href="#hero" className="hover:text-copper-600 dark:hover:text-copper-400 transition flex items-center gap-1">
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
}
