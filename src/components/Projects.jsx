import React from 'react';
import { Sparkles, Cloud, Layers, LifeBuoy, Box } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="space-y-6 pt-6">
      <div className="flex items-center gap-2">
        <span className="text-xs font-mono font-semibold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase">04 // Featured Projects</span>
        <div className="h-px bg-slate-200 dark:bg-dark-border flex-1"></div>
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Production Work & Key Projects</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">A selection of platforms, SaaS features, and full-stack systems I've developed.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Project 1: MCP Platform (Spotlight) */}
        <div className="md:col-span-2 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-indigo-50/60 via-white to-purple-50/40 dark:from-dark-card dark:via-dark-surface dark:to-indigo-950/20 border border-indigo-200/80 dark:border-indigo-900/40 shadow-sm relative overflow-hidden group card-hover">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-indigo-600 text-white">
                Featured Innovation
              </span>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">Full-Stack Platform</span>
            </div>
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Model Context Protocol (MCP) Platform
          </h3>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-4 max-w-3xl">
            Built an end-to-end MCP platform leveraging AI-assisted development. Architected the complete system lifecycle: UI/UX design, interactive frontend, high-throughput Laravel backend API integration, and standard Model Context Protocol functionality to bridge AI models with application tools and data contexts.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5 py-3 border-y border-slate-200/60 dark:border-dark-border/80 text-xs">
            <div>
              <span className="text-slate-400 block font-mono">Role:</span>
              <span className="font-medium text-slate-700 dark:text-slate-200">Full-Stack Lead & Backend Architecture</span>
            </div>
            <div>
              <span className="text-slate-400 block font-mono">Specialty:</span>
              <span className="font-medium text-slate-700 dark:text-slate-200">MCP Protocol, Tool Calling, API Design</span>
            </div>
            <div>
              <span className="text-slate-400 block font-mono">Methodology:</span>
              <span className="font-medium text-slate-700 dark:text-slate-200">AI-Assisted Accelerated Engineering</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="project-pill">Laravel</span>
            <span className="project-pill">PHP</span>
            <span className="project-pill">MCP Protocol</span>
            <span className="project-pill">RESTful APIs</span>
            <span className="project-pill">AI Models</span>
            <span className="project-pill">UI/UX Design</span>
          </div>
        </div>

        {/* Project 2: ServerAvatar Product Core */}
        <div className="p-6 rounded-2xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border hover:border-slate-300 dark:hover:border-slate-700 transition shadow-sm flex flex-col justify-between card-hover">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Company Live Product
              </span>
              <Cloud className="w-4 h-4 text-slate-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              ServerAvatar Core Platform
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              Contributed to product features, API development, bug fixing, test suite coverage, and complex third-party API integrations as part of the core backend engineering team for ServerAvatar's live cloud management platform.
            </p>
          </div>
          <div>
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100 dark:border-dark-border">
              <span className="project-pill font-semibold text-emerald-600 dark:text-emerald-400">Live Product</span>
              <span className="project-pill">Laravel</span>
              <span className="project-pill">REST APIs</span>
              <span className="project-pill">Cloud Integration</span>
              <span className="project-pill">Testing</span>
            </div>
          </div>
        </div>

        {/* Project 3: Customer Portal */}
        <div className="p-6 rounded-2xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border hover:border-slate-300 dark:hover:border-slate-700 transition shadow-sm flex flex-col justify-between card-hover">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                Company Live Portal
              </span>
              <Layers className="w-4 h-4 text-slate-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              Hosting Customer Portal
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              Engineered backend services for a full customer portal enabling users to manage WordPress hosting, automated backup schedules, server traffic monitoring, analytics dashboards, and billing/subscription lifecycles.
            </p>
          </div>
          <div>
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100 dark:border-dark-border">
              <span className="project-pill font-semibold text-indigo-600 dark:text-indigo-400">Live Portal</span>
              <span className="project-pill">Laravel</span>
              <span className="project-pill">MySQL</span>
              <span className="project-pill">Billing & Subscriptions</span>
              <span className="project-pill">Backups Engine</span>
            </div>
          </div>
        </div>

        {/* Project 4: Support Ticket System */}
        <div className="p-6 rounded-2xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border hover:border-slate-300 dark:hover:border-slate-700 transition shadow-sm flex flex-col justify-between card-hover">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Company Live Product
              </span>
              <LifeBuoy className="w-4 h-4 text-slate-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              Support System (Company Product)
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              Worked on a ticket-based support system to manage customer requests and issues. Implemented status tracking, priority handling, notifications, and response timeline auditing as a live company product.
            </p>
          </div>
          <div>
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100 dark:border-dark-border">
              <span className="project-pill font-semibold text-emerald-600 dark:text-emerald-400">Live Product</span>
              <span className="project-pill">Laravel</span>
              <span className="project-pill">REST APIs</span>
              <span className="project-pill">MySQL</span>
              <span className="project-pill">Role Management</span>
            </div>
          </div>
        </div>

        {/* Project 5: Lot Tracking System (TexPro) */}
        <div className="p-6 rounded-2xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border hover:border-slate-300 dark:hover:border-slate-700 transition shadow-sm flex flex-col justify-between card-hover">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-medium text-sky-600 dark:text-sky-400">Supply Chain / Industrial</span>
              <Box className="w-4 h-4 text-slate-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              TexPro — Lot Tracking System
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              Developed a web-based lot tracking software system featuring responsive frontend UI, backend API integration, and relational PostgreSQL database operations for tracking manufacturing batches in real time.
            </p>
          </div>
          <div>
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100 dark:border-dark-border">
              <span className="project-pill">React.js</span>
              <span className="project-pill">Bootstrap</span>
              <span className="project-pill">ASP.NET / C#</span>
              <span className="project-pill">PostgreSQL</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
