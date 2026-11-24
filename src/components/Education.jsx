import React from 'react';

export default function Education() {
  return (
    <section id="education" className="space-y-6 pt-6">
      <div className="flex items-center gap-2">
        <span className="text-xs font-mono font-semibold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase">05 // Education</span>
        <div className="h-px bg-slate-200 dark:bg-dark-border flex-1"></div>
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Academic Background</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Strong foundational computer science background with top-tier academic scores.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Degree 1 */}
        <div className="p-6 rounded-2xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border shadow-sm relative overflow-hidden card-hover">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60 mb-2">
                Graduated 2024
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Bachelor of Engineering (B.E.)</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">Computer Science & Engineering</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 font-mono">9.09</div>
              <div className="text-[11px] text-slate-400 font-mono">CGPA / 10</div>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-dark-border/80 space-y-1">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Gujarat Technological University (GTU)
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              S.N. Patel Institute of Technology and Research Centre, Bardoli
            </p>
          </div>
        </div>

        {/* Degree 2 */}
        <div className="p-6 rounded-2xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border shadow-sm relative overflow-hidden card-hover">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 mb-2">
                Completed 2021
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Diploma in Computer Engineering</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">Computer Engineering</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">9.69</div>
              <div className="text-[11px] text-slate-400 font-mono">CGPA / 10</div>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-dark-border/80 space-y-1">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Gujarat Technological University (GTU)
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Government Polytechnic for Girls College, Surat, Gujarat
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
