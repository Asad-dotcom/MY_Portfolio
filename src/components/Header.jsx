import React from 'react';
import ThemeToggle from './ThemeToggle';
import { useTheme } from '../context/ThemeContext';

const Header = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <nav className={`fixed top-0 w-full z-50 border-b transition-colors duration-500 ${
      isDark 
        ? 'border-white/5 bg-slate-950/50 backdrop-blur-xl' 
        : 'border-slate-200 bg-white/70 backdrop-blur-xl'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className={`text-xl font-bold bg-gradient-to-r bg-clip-text text-transparent tracking-tighter ${
          isDark ? 'from-indigo-400 to-cyan-400' : 'from-indigo-600 to-cyan-600'
        }`}>
          MUHAMMAD ASAD
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#hero" className={`transition-colors cursor-pointer ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>Home</a>
          <a href="#experience" className={`transition-colors cursor-pointer ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>Experience</a>
          <a href="#projects" className={`transition-colors cursor-pointer ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>Projects</a>
          <a href="#skills" className={`transition-colors cursor-pointer ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}>Skills</a>
          <ThemeToggle />
          <a href="/Muhammad_Asad_CV.pdf" download className={`px-5 py-2 rounded-xl font-medium transition-all ${
            isDark 
              ? 'bg-indigo-600/10 hover:bg-indigo-600/20 border border-indigo-500/20 text-indigo-400' 
              : 'bg-indigo-600/10 hover:bg-indigo-600/20 border border-indigo-500/30 text-indigo-600'
          }`}>
            Resume
          </a>
        </div>
        {/* Mobile: just the toggle */}
        <div className="flex md:hidden items-center gap-4">
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Header;
