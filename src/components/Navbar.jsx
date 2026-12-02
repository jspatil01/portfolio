import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, ArrowUpRight, Menu, X } from 'lucide-react';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-paper-bg/85 dark:bg-carbon-bg/85 border-b border-paper-border dark:border-carbon-border transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo / Name */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-copper-500 to-amber-600 flex items-center justify-center text-white font-bold text-sm tracking-wide shadow-sm group-hover:scale-105 transition-transform duration-200">
            JP
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sm tracking-tight text-paper-ink dark:text-carbon-ink group-hover:text-copper-600 dark:group-hover:text-copper-400 transition-colors">
              Jayshree Patil
            </span>
            <span className="text-[11px] text-paper-muted dark:text-carbon-muted font-mono">Backend Developer</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-paper-muted dark:text-carbon-muted">
          <a href="#about" className="hover:text-copper-600 dark:hover:text-copper-400 transition-colors">About</a>
          <a href="#experience" className="hover:text-copper-600 dark:hover:text-copper-400 transition-colors">Experience</a>
          <a href="#skills" className="hover:text-copper-600 dark:hover:text-copper-400 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-copper-600 dark:hover:text-copper-400 transition-colors">Projects</a>
          <a href="#education" className="hover:text-copper-600 dark:hover:text-copper-400 transition-colors">Education</a>
          <a href="#contact" className="hover:text-copper-600 dark:hover:text-copper-400 transition-colors">Contact</a>
        </nav>

        {/* Right actions: Theme toggle + Contact CTA */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2 rounded-xl text-paper-muted hover:text-paper-ink dark:text-carbon-muted dark:hover:text-carbon-ink hover:bg-paper-surface dark:hover:bg-carbon-card border border-transparent hover:border-paper-border dark:hover:border-carbon-border transition-all"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-paper-ink" />
            )}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold text-white bg-copper-600 hover:bg-copper-700 dark:bg-copper-500 dark:hover:bg-copper-600 shadow-sm transition-all hover:shadow hover:shadow-copper-500/25"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(prev => !prev)}
            aria-label="Toggle Menu"
            className="md:hidden p-2 rounded-xl text-paper-muted dark:text-carbon-muted hover:bg-paper-surface dark:hover:bg-carbon-card border border-paper-border dark:border-carbon-border"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-surface px-4 py-4 space-y-3">
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-sm font-medium text-paper-muted dark:text-carbon-muted hover:text-copper-600 dark:hover:text-copper-400"
          >
            About
          </a>
          <a
            href="#experience"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-sm font-medium text-paper-muted dark:text-carbon-muted hover:text-copper-600 dark:hover:text-copper-400"
          >
            Experience
          </a>
          <a
            href="#skills"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-sm font-medium text-paper-muted dark:text-carbon-muted hover:text-copper-600 dark:hover:text-copper-400"
          >
            Skills
          </a>
          <a
            href="#projects"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-sm font-medium text-paper-muted dark:text-carbon-muted hover:text-copper-600 dark:hover:text-copper-400"
          >
            Projects
          </a>
          <a
            href="#education"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-sm font-medium text-paper-muted dark:text-carbon-muted hover:text-copper-600 dark:hover:text-copper-400"
          >
            Education
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1 text-sm font-medium text-paper-muted dark:text-carbon-muted hover:text-copper-600 dark:hover:text-copper-400"
          >
            Contact
          </a>
          <div className="pt-2 border-t border-paper-border dark:border-carbon-border">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-2 text-xs font-semibold rounded-xl text-white bg-copper-600 dark:bg-copper-500"
            >
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
