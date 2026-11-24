import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, ArrowRight, Menu, X } from 'lucide-react';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-dark-bg/80 border-b border-slate-200/80 dark:border-dark-border transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo / Name */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white font-bold text-sm tracking-wide shadow-sm group-hover:scale-105 transition-transform duration-200">
            JP
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              Jayshree Patil
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">Backend Developer</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a href="#about" className="hover:text-indigo-600 dark:hover:text-white transition-colors">About</a>
          <a href="#experience" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Experience</a>
          <a href="#skills" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Skills</a>
          <a href="#projects" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Projects</a>
          <a href="#education" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Education</a>
          <a href="#contact" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Contact</a>
        </nav>

        {/* Right actions: Theme toggle + Contact CTA */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-dark-card border border-transparent hover:border-slate-200 dark:hover:border-dark-border transition-all"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-all hover:shadow hover:shadow-indigo-500/25"
          >
            <span>Let's Talk</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(prev => !prev)}
            aria-label="Toggle Menu"
            className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-card border border-slate-200 dark:border-dark-border"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 dark:border-dark-border bg-white dark:bg-dark-surface px-4 py-4 space-y-3">
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600"
          >
            About
          </a>
          <a
            href="#experience"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600"
          >
            Experience
          </a>
          <a
            href="#skills"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600"
          >
            Skills
          </a>
          <a
            href="#projects"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600"
          >
            Projects
          </a>
          <a
            href="#education"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600"
          >
            Education
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600"
          >
            Contact
          </a>
          <div className="pt-2 border-t border-slate-100 dark:border-dark-border">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-2 text-xs font-semibold rounded-lg text-white bg-indigo-600"
            >
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
