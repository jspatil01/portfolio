import React from 'react';

export default function Experience() {
  return (
    <section id="experience" className="space-y-6 pt-6">
      <div className="flex items-center gap-3">
        <span className="text-xs font-mono font-semibold tracking-wider text-copper-600 dark:text-copper-400 uppercase">02 // Experience</span>
        <div className="h-px bg-paper-border dark:bg-carbon-border flex-1"></div>
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-paper-ink dark:text-carbon-ink tracking-tight">
          Work History &amp;{' '}
          <span className="text-copper-600 dark:text-copper-400">Commercial Roles</span>
        </h2>
        <p className="text-sm text-paper-muted dark:text-carbon-muted">Hands-on software development across cloud infrastructure, web apps, and design.</p>
      </div>

      {/* Timeline Container */}
      <div className="relative border-l border-paper-border dark:border-carbon-border ml-3 sm:ml-4 pl-6 sm:pl-8 space-y-10 pt-4">

        {/* Role 1: ServerAvatar */}
        <div className="relative group">
          <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-copper-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-copper-500 border-4 border-paper-bg dark:border-carbon-bg"></span>
          </div>

          <div className="p-6 rounded-2xl bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border shadow-sm hover:border-copper-300 dark:hover:border-copper-700/70 transition-all card-hover">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div>
                <h3 className="text-lg font-bold text-paper-ink dark:text-carbon-ink">Jr. Backend Developer</h3>
                <div className="text-sm font-medium text-copper-600 dark:text-copper-400">ServerAvatar Cloud Technologies Pvt. Ltd</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-copper-50 dark:bg-copper-900/30 text-copper-700 dark:text-copper-300 border border-copper-200 dark:border-copper-700/50">
                  July 2024 – Present
                </span>
                <span className="text-xs text-paper-muted dark:text-carbon-muted">Surat, Gujarat</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-paper-muted dark:text-carbon-muted mb-4 leading-relaxed">
              Contributing to core cloud management features, automating server operations, and delivering secure, high-throughput REST APIs.
            </p>

            <ul className="space-y-2 text-xs sm:text-sm text-paper-muted dark:text-carbon-muted list-disc list-outside pl-4 marker:text-copper-500">
              <li>Develop and maintain <strong className="text-paper-ink dark:text-carbon-ink">Laravel RESTful APIs</strong>, backend features, complex database transactions, request validation, and token authentication.</li>
              <li>Integrate third-party and external cloud APIs, test and debug production web applications, and conduct in-depth bug analysis and resolution.</li>
              <li>Utilize modern <strong className="text-paper-ink dark:text-carbon-ink">Git workflows</strong> (GitHub, GitLab, Bitbucket) and leverage <strong className="text-paper-ink dark:text-carbon-ink">AI-assisted tools</strong> to accelerate test creation and code refactoring.</li>
              <li>Collaborate with cross-functional engineers to support server management features and customer-facing portal upgrades.</li>
            </ul>

            <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-paper-border/70 dark:border-carbon-border">
              <span className="skill-tag">PHP 8</span>
              <span className="skill-tag">Laravel</span>
              <span className="skill-tag">REST APIs</span>
              <span className="skill-tag">MySQL</span>
              <span className="skill-tag">Ubuntu Server</span>
              <span className="skill-tag">Postman</span>
              <span className="skill-tag">AI Coding Tools</span>
            </div>
          </div>
        </div>

        {/* Role 2: Lynx Softech */}
        <div className="relative group">
          <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-paper-border dark:bg-carbon-border border-4 border-paper-bg dark:border-carbon-bg group-hover:bg-copper-400 transition-colors duration-200"></div>

          <div className="p-6 rounded-2xl bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border shadow-sm hover:border-copper-300 dark:hover:border-copper-700/60 transition-all card-hover">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div>
                <h3 className="text-lg font-bold text-paper-ink dark:text-carbon-ink">Web Developer Intern</h3>
                <div className="text-sm font-medium text-paper-muted dark:text-carbon-muted">Lynx Softech</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-paper-surface dark:bg-carbon-surface text-paper-muted dark:text-carbon-muted border border-paper-border dark:border-carbon-border">
                  Jan 2024 – Apr 2024
                </span>
                <span className="text-xs text-paper-muted dark:text-carbon-muted">Surat, Gujarat</span>
              </div>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-paper-muted dark:text-carbon-muted list-disc list-outside pl-4 marker:text-copper-400">
              <li>Developed a comprehensive lot-tracking web application using <strong className="text-paper-ink dark:text-carbon-ink">React.js, ASP.NET, and PostgreSQL</strong>.</li>
              <li>Designed and integrated backend APIs to manage PostgreSQL data operations, inventory movements, and batch tracking.</li>
              <li>Collaborated with team members to resolve bugs and verify client data flow consistency.</li>
            </ul>

            <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-paper-border/70 dark:border-carbon-border">
              <span className="skill-tag">React.js</span>
              <span className="skill-tag">ASP.NET</span>
              <span className="skill-tag">PostgreSQL</span>
              <span className="skill-tag">API Integration</span>
            </div>
          </div>
        </div>

        {/* Role 3: Toshal Infotech */}
        <div className="relative group">
          <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-paper-border dark:bg-carbon-border border-4 border-paper-bg dark:border-carbon-bg group-hover:bg-copper-400 transition-colors duration-200"></div>

          <div className="p-6 rounded-2xl bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border shadow-sm hover:border-copper-300 dark:hover:border-copper-700/60 transition-all card-hover">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div>
                <h3 className="text-lg font-bold text-paper-ink dark:text-carbon-ink">Web Designer Intern</h3>
                <div className="text-sm font-medium text-paper-muted dark:text-carbon-muted">Toshal Infotech</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-paper-surface dark:bg-carbon-surface text-paper-muted dark:text-carbon-muted border border-paper-border dark:border-carbon-border">
                  Jul 2023 – Aug 2023
                </span>
                <span className="text-xs text-paper-muted dark:text-carbon-muted">Surat, Gujarat</span>
              </div>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-paper-muted dark:text-carbon-muted list-disc list-outside pl-4 marker:text-copper-400">
              <li>Developed responsive web layouts using <strong className="text-paper-ink dark:text-carbon-ink">HTML, CSS, and Bootstrap</strong> with a strict focus on usability and cross-device compatibility.</li>
              <li>Translated design mockups into pixel-perfect, clean markup adhering to web standards.</li>
            </ul>

            <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-paper-border/70 dark:border-carbon-border">
              <span className="skill-tag">HTML5</span>
              <span className="skill-tag">CSS3</span>
              <span className="skill-tag">Bootstrap</span>
              <span className="skill-tag">Responsive UI</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
