import React from 'react';
import { Sparkles, Sun, Moon } from 'lucide-react';
import { useTheme } from '../App';

const Header = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header
      className="glass sticky top-0 z-50 border-b px-6 py-4"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-xl gradient-accent flex items-center justify-center animate-pulse-glow"
          >
            <Sparkles size={17} className="text-white" />
          </div>
          <div className="flex flex-col leading-none">
            <span
              className="font-display text-xl font-bold text-gradient"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              FitAI
            </span>
            <span className="text-xs hidden sm:block" style={{ color: 'var(--text-muted)' }}>
              Virtual Try‑On
            </span>
          </div>
        </div>

        {/* Nav right side */}
        <div className="flex items-center gap-3">

          {/* How it works link */}
          <a
            href="#how"
            className="text-sm transition-colors hidden sm:block"
            style={{ color: 'var(--text-secondary)' }}
            onMouseEnter={e => e.target.style.color = 'var(--accent)'}
            onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
          >
            How it works
          </a>

          {/* Dark / Light toggle */}
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 btn-ghost"
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark
              ? <Sun  size={18} style={{ color: 'var(--accent-light)' }} />
              : <Moon size={18} style={{ color: 'var(--accent-dark)'  }} />
            }
          </button>

        </div>
      </div>
    </header>
  );
};

export default Header;