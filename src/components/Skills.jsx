import React from 'react';
import { Server, Database, Sparkles, CheckCircle2, GitBranch, Layout } from 'lucide-react';

export default function Skills() {
  return (
    <section id="skills" className="space-y-6 pt-6">
      <div className="flex items-center gap-3">
        <span className="text-xs font-mono font-semibold tracking-wider text-copper-600 dark:text-copper-400 uppercase">03 // Technical Stack</span>
        <div className="h-px bg-paper-border dark:bg-carbon-border flex-1"></div>
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-paper-ink dark:text-carbon-ink tracking-tight">
          Skills &amp;{' '}
          <span className="text-copper-600 dark:text-copper-400">Tech Ecosystem</span>
        </h2>
        <p className="text-sm text-paper-muted dark:text-carbon-muted">Tools, languages, databases, and environments I use to build production systems.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        
        {/* Skill Card 1: Backend (Core) */}
        <div className="p-6 rounded-2xl bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border hover:border-copper-400 dark:hover:border-copper-500/60 transition-all shadow-sm card-hover">
          <div className="w-10 h-10 rounded-xl bg-copper-50 dark:bg-copper-900/30 border border-copper-200 dark:border-copper-700/50 flex items-center justify-center text-copper-600 dark:text-copper-400 mb-4">
            <Server className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-paper-ink dark:text-carbon-ink mb-2">Backend Development</h3>
          <p className="text-xs text-paper-muted dark:text-carbon-muted mb-3">Core strengths in enterprise server-side development and API architecture.</p>
          <div className="flex flex-wrap gap-1.5">
            <span className="skill-tag">PHP</span>
            <span className="skill-tag font-semibold text-copper-600 dark:text-copper-400">Laravel</span>
            <span className="skill-tag">RESTful APIs</span>
            <span className="skill-tag">API Authentication</span>
            <span className="skill-tag">Validation Rules</span>
            <span className="skill-tag">Middleware</span>
          </div>
        </div>

        {/* Skill Card 2: Databases */}
        <div className="p-6 rounded-2xl bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border hover:border-copper-400 dark:hover:border-copper-500/60 transition-all shadow-sm card-hover">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 flex items-center justify-center text-emerald-700 dark:text-emerald-400 mb-4">
            <Database className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-paper-ink dark:text-carbon-ink mb-2">Databases &amp; Storage</h3>
          <p className="text-xs text-paper-muted dark:text-carbon-muted mb-3">Relational schema design, normalization, queries, and optimization.</p>
          <div className="flex flex-wrap gap-1.5">
            <span className="skill-tag font-semibold text-emerald-700 dark:text-emerald-400">MySQL</span>
            <span className="skill-tag font-semibold text-emerald-700 dark:text-emerald-400">PostgreSQL</span>
            <span className="skill-tag">Eloquent ORM</span>
            <span className="skill-tag">Migrations</span>
            <span className="skill-tag">Indexing</span>
            <span className="skill-tag">Data Integrity</span>
          </div>
        </div>

        {/* Skill Card 3: AI & Next-Gen Tooling */}
        <div className="p-6 rounded-2xl bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border hover:border-copper-400 dark:hover:border-copper-500/60 transition-all shadow-sm card-hover">
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50 flex items-center justify-center text-amber-700 dark:text-amber-400 mb-4">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-paper-ink dark:text-carbon-ink mb-2">AI-Assisted Engineering</h3>
          <p className="text-xs text-paper-muted dark:text-carbon-muted mb-3">Integrating AI workflows, MCP architectures, and intelligent tools.</p>
          <div className="flex flex-wrap gap-1.5">
            <span className="skill-tag font-semibold text-amber-700 dark:text-amber-400">MCP Platform</span>
            <span className="skill-tag">AI-Assisted Coding</span>
            <span className="skill-tag">AI Models</span>
            <span className="skill-tag">Prompt Engineering</span>
            <span className="skill-tag">Workflow Automation</span>
          </div>
        </div>

        {/* Skill Card 4: API Testing & QA */}
        <div className="p-6 rounded-2xl bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border hover:border-copper-400 dark:hover:border-copper-500/60 transition-all shadow-sm card-hover">
          <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-800/50 flex items-center justify-center text-orange-700 dark:text-orange-400 mb-4">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-paper-ink dark:text-carbon-ink mb-2">Testing &amp; Debugging</h3>
          <p className="text-xs text-paper-muted dark:text-carbon-muted mb-3">API contracts, payload verification, and error diagnostics.</p>
          <div className="flex flex-wrap gap-1.5">
            <span className="skill-tag font-semibold text-orange-700 dark:text-orange-400">Postman</span>
            <span className="skill-tag">REST API Testing</span>
            <span className="skill-tag">Software Testing</span>
            <span className="skill-tag">Bug Analysis</span>
            <span className="skill-tag">API Documentation</span>
          </div>
        </div>

        {/* Skill Card 5: Version Control & DevOps */}
        <div className="p-6 rounded-2xl bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border hover:border-copper-400 dark:hover:border-copper-500/60 transition-all shadow-sm card-hover">
          <div className="w-10 h-10 rounded-xl bg-stone-100 dark:bg-stone-800/60 border border-stone-300 dark:border-stone-700 flex items-center justify-center text-stone-700 dark:text-stone-300 mb-4">
            <GitBranch className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-paper-ink dark:text-carbon-ink mb-2">DevOps &amp; Server</h3>
          <p className="text-xs text-paper-muted dark:text-carbon-muted mb-3">Version control systems and Linux server administration.</p>
          <div className="flex flex-wrap gap-1.5">
            <span className="skill-tag">Git</span>
            <span className="skill-tag">GitHub</span>
            <span className="skill-tag">GitLab</span>
            <span className="skill-tag">Bitbucket</span>
            <span className="skill-tag font-semibold text-copper-600 dark:text-copper-400">Ubuntu Server</span>
            <span className="skill-tag">CLI / Shell</span>
          </div>
        </div>

        {/* Skill Card 6: Frontend Knowledge */}
        <div className="p-6 rounded-2xl bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border hover:border-copper-400 dark:hover:border-copper-500/60 transition-all shadow-sm card-hover">
          <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 flex items-center justify-center text-rose-700 dark:text-rose-400 mb-4">
            <Layout className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-paper-ink dark:text-carbon-ink mb-2">Frontend Foundation</h3>
          <p className="text-xs text-paper-muted dark:text-carbon-muted mb-3">Capable of building and integrating clean client interfaces.</p>
          <div className="flex flex-wrap gap-1.5">
            <span className="skill-tag">HTML5</span>
            <span className="skill-tag">CSS3</span>
            <span className="skill-tag">JavaScript (ES6+)</span>
            <span className="skill-tag">Bootstrap</span>
            <span className="skill-tag">React.js</span>
          </div>
        </div>

      </div>
    </section>
  );
}
