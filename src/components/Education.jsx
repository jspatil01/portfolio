import React from 'react';

export default function Education() {
  return (
    <section id="education" className="space-y-6 pt-6">
      <div className="flex items-center gap-3">
        <span className="text-xs font-mono font-semibold tracking-wider text-copper-600 dark:text-copper-400 uppercase">05 // Education</span>
        <div className="h-px bg-paper-border dark:bg-carbon-border flex-1"></div>
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-paper-ink dark:text-carbon-ink tracking-tight">
          Academic{' '}
          <span className="text-copper-600 dark:text-copper-400">Background</span>
        </h2>
        <p className="text-sm text-paper-muted dark:text-carbon-muted">Strong foundational computer science background with top-tier academic scores.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Degree 1 */}
        <div className="p-6 rounded-2xl bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border hover:border-copper-300 dark:hover:border-copper-700/60 shadow-sm relative overflow-hidden card-hover">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-copper-50 dark:bg-copper-900/30 text-copper-700 dark:text-copper-300 border border-copper-200 dark:border-copper-700/50 mb-2">
                Graduated 2024
              </div>
              <h3 className="text-lg font-bold text-paper-ink dark:text-carbon-ink">Bachelor of Engineering (B.E.)</h3>
              <p className="text-sm text-paper-muted dark:text-carbon-muted font-medium">Computer Science &amp; Engineering</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-extrabold text-copper-600 dark:text-copper-400 font-mono">9.09</div>
              <div className="text-[11px] text-paper-muted dark:text-carbon-muted font-mono">CGPA / 10</div>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-paper-border/70 dark:border-carbon-border space-y-1">
            <p className="text-xs font-semibold text-paper-ink dark:text-carbon-ink">
              Gujarat Technological University (GTU)
            </p>
            <p className="text-xs text-paper-muted dark:text-carbon-muted">
              S.N. Patel Institute of Technology and Research Centre, Bardoli
            </p>
          </div>
        </div>

        {/* Degree 2 */}
        <div className="p-6 rounded-2xl bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border hover:border-copper-300 dark:hover:border-copper-700/60 shadow-sm relative overflow-hidden card-hover">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 mb-2">
                Completed 2021
              </div>
              <h3 className="text-lg font-bold text-paper-ink dark:text-carbon-ink">Diploma in Computer Engineering</h3>
              <p className="text-sm text-paper-muted dark:text-carbon-muted font-medium">Computer Engineering</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-400 font-mono">9.69</div>
              <div className="text-[11px] text-paper-muted dark:text-carbon-muted font-mono">CGPA / 10</div>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-paper-border/70 dark:border-carbon-border space-y-1">
            <p className="text-xs font-semibold text-paper-ink dark:text-carbon-ink">
              Gujarat Technological University (GTU)
            </p>
            <p className="text-xs text-paper-muted dark:text-carbon-muted">
              Government Polytechnic for Girls College, Surat, Gujarat
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
