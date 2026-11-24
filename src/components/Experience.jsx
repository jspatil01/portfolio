import React from 'react';

export default function Experience() {
  return (
    <section id="experience" className="space-y-6 pt-6">
      <div className="flex items-center gap-2">
        <span className="text-xs font-mono font-semibold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase">02 // Experience</span>
        <div className="h-px bg-slate-200 dark:bg-dark-border flex-1"></div>
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Work History & Commercial Roles</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Hands-on software development across cloud infrastructure, web apps, and design.</p>
      </div>

      {/* Timeline Container */}
      <div className="relative border-l border-slate-200 dark:border-dark-border ml-3 sm:ml-4 pl-6 sm:pl-8 space-y-10 pt-4">

        {/* Role 1: ServerAvatar */}
        <div className="relative group">
          <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-indigo-600 border-4 border-slate-50 dark:border-dark-bg"></span>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border shadow-sm hover:border-indigo-300 dark:hover:border-indigo-800 transition-all card-hover">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Jr. Backend Developer</h3>
                <div className="text-sm font-medium text-indigo-600 dark:text-indigo-400">ServerAvatar Cloud Technologies Pvt. Ltd</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60">
                  July 2024 – Present
                </span>
                <span className="text-xs text-slate-400">Surat, Gujarat</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
              Contributing to core cloud management features, automating server operations, and delivering secure, high-throughput REST APIs.
            </p>

            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc list-outside pl-4 marker:text-indigo-500">
              <li>Develop and maintain <strong>Laravel RESTful APIs</strong>, backend features, complex database transactions, request validation, and token authentication.</li>
              <li>Integrate third-party and external cloud APIs, test and debug production web applications, and conduct in-depth bug analysis and resolution.</li>
              <li>Utilize modern <strong>Git workflows</strong> (GitHub, GitLab, Bitbucket) and leverage <strong>AI-assisted tools</strong> to accelerate test creation and code refactoring.</li>
              <li>Collaborate with cross-functional engineers to support server management features and customer-facing portal upgrades.</li>
            </ul>

            <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-slate-100 dark:border-dark-border/80">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">PHP 8</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Laravel</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">REST APIs</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">MySQL</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Ubuntu Server</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Postman</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">AI Coding Tools</span>
            </div>
          </div>
        </div>

        {/* Role 2: Lynx Softech */}
        <div className="relative group">
          <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-slate-300 dark:bg-slate-600 border-4 border-slate-50 dark:border-dark-bg group-hover:scale-125 transition-transform duration-200"></div>

          <div className="p-6 rounded-2xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all card-hover">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Web Developer Intern</h3>
                <div className="text-sm font-medium text-slate-600 dark:text-slate-300">Lynx Softech</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  Jan 2024 – Apr 2024
                </span>
                <span className="text-xs text-slate-400">Surat, Gujarat</span>
              </div>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc list-outside pl-4 marker:text-slate-400">
              <li>Developed a comprehensive lot-tracking web application using <strong>React.js, ASP.NET, and PostgreSQL</strong>.</li>
              <li>Designed and integrated backend APIs to manage PostgreSQL data operations, inventory movements, and batch tracking.</li>
              <li>Collaborated with team members to resolve bugs and verify client data flow consistency.</li>
            </ul>

            <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-slate-100 dark:border-dark-border/80">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">React.js</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">ASP.NET</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">PostgreSQL</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">API Integration</span>
            </div>
          </div>
        </div>

        {/* Role 3: Toshal Infotech */}
        <div className="relative group">
          <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-slate-300 dark:bg-slate-600 border-4 border-slate-50 dark:border-dark-bg group-hover:scale-125 transition-transform duration-200"></div>

          <div className="p-6 rounded-2xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all card-hover">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Web Designer Intern</h3>
                <div className="text-sm font-medium text-slate-600 dark:text-slate-300">Toshal Infotech</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  Jul 2023 – Aug 2023
                </span>
                <span className="text-xs text-slate-400">Surat, Gujarat</span>
              </div>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc list-outside pl-4 marker:text-slate-400">
              <li>Developed responsive web layouts using <strong>HTML, CSS, and Bootstrap</strong> with a strict focus on usability and cross-device compatibility.</li>
              <li>Translated design mockups into pixel-perfect, clean markup adhering to web standards.</li>
            </ul>

            <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-slate-100 dark:border-dark-border/80">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">HTML5</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">CSS3</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Bootstrap</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Responsive UI</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
