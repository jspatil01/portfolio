import React from 'react';
import { MapPin, Code2, Server, Cpu, Languages } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="space-y-6 pt-6">
      <div className="flex items-center gap-2">
        <span className="text-xs font-mono font-semibold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase">01 // Profile</span>
        <div className="h-px bg-slate-200 dark:bg-dark-border flex-1"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Architecting reliable backends that power real-world SaaS products.
          </h2>
          <p>
            I am a results-oriented <strong>Backend Developer</strong> with <strong>2+ years of experience</strong> specializing in <strong>PHP, Laravel, and RESTful API development</strong>. Currently at <span className="text-indigo-600 dark:text-indigo-400 font-medium">ServerAvatar Cloud Technologies</span>, I build backend capabilities for mission-critical cloud hosting management, database schema design, external API integrations, and authentication systems.
          </p>
          <p>
            My engineering philosophy blends solid software craftsmanship (REST principles, query optimization, clean architecture) with cutting-edge tools like <strong>AI-assisted development</strong> and <strong>Model Context Protocol (MCP)</strong> to write safer, cleaner code faster.
          </p>
          <p>
            With an exceptional academic background (<strong className="text-slate-900 dark:text-white">CGPA 9.09 in B.E. Computer Science</strong> and <strong className="text-slate-900 dark:text-white">9.69 in Diploma Computer Engineering</strong>), I bring both theoretical depth and relentless hands-on problem-solving to every engineering team I collaborate with.
          </p>
        </div>

        {/* Quick Facts Card */}
        <div className="p-6 rounded-2xl bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border space-y-4 self-start shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider font-mono">Quick Highlights</h3>
          <ul className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
              <span>Surat, Gujarat, India (Open to Remote / Relocation)</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Code2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
              <span>Core Stack: PHP, Laravel, MySQL, PostgreSQL, REST APIs</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Server className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
              <span>Ubuntu Linux Basic Server Configuration</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Cpu className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
              <span>AI-Assisted Development & MCP Platform Integrations</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Languages className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
              <span>English, Hindi, Gujarati, Marathi</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
