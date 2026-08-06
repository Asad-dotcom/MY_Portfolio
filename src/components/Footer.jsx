import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Footer = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <footer className={`py-20 border-t ${isDark ? 'border-white/5' : 'border-slate-200'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className={`text-4xl font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>Let's build something <br/>extraordinary.</h2>
            <p className={`text-lg mb-8 max-w-md ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
            <div className="space-y-4">
              <a href="mailto:asad209673@gmail.com" className={`flex items-center gap-4 transition-colors group ${isDark ? 'text-slate-300 hover:text-indigo-400' : 'text-slate-600 hover:text-indigo-600'}`}>
                <span className={`p-3 rounded-xl transition-colors ${isDark ? 'bg-white/5 group-hover:bg-indigo-500/10' : 'bg-slate-100 group-hover:bg-indigo-100'}`}>📧</span>
                asad209673@gmail.com
              </a>
              <div className={`flex items-center gap-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                <span className={`p-3 rounded-xl ${isDark ? 'bg-white/5' : 'bg-slate-100'}`}>📱</span>
                +92 342 828 1547
              </div>
              <div className={`flex items-center gap-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                <span className={`p-3 rounded-xl ${isDark ? 'bg-white/5' : 'bg-slate-100'}`}>📍</span>
                Lahore, Pakistan
              </div>
            </div>
          </div>
          
          <div className={`border p-8 md:p-12 rounded-3xl ${
            isDark ? 'bg-slate-900/40 border-white/5' : 'bg-white/60 border-slate-200 shadow-sm'
          }`}>
            <h3 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>Quick Links</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <a href="#hero" className={`block transition-colors ${isDark ? 'text-slate-500 hover:text-white' : 'text-slate-400 hover:text-slate-900'}`}>Home</a>
                <a href="#about" className={`block transition-colors ${isDark ? 'text-slate-500 hover:text-white' : 'text-slate-400 hover:text-slate-900'}`}>About</a>
                <a href="#skills" className={`block transition-colors ${isDark ? 'text-slate-500 hover:text-white' : 'text-slate-400 hover:text-slate-900'}`}>Skills</a>
              </div>
              <div className="space-y-4">
                <a href="https://my-portfolio-gold-two-19.vercel.app" target="_blank" rel="noopener noreferrer" className={`block transition-colors ${isDark ? 'text-slate-500 hover:text-white' : 'text-slate-400 hover:text-slate-900'}`}>Portfolio</a>
                <a href="https://github.com/Asad-dotcom" target="_blank" className={`block transition-colors ${isDark ? 'text-slate-500 hover:text-white' : 'text-slate-400 hover:text-slate-900'}`}>GitHub</a>
                <a href="https://linkedin.com/in/muhammad-asad-1bba8b395" target="_blank" className={`block transition-colors ${isDark ? 'text-slate-500 hover:text-white' : 'text-slate-400 hover:text-slate-900'}`}>LinkedIn</a>
              </div>
            </div>
            
            <div className={`mt-12 pt-8 border-t ${isDark ? 'border-white/5' : 'border-slate-200'}`}>
              <p className={`text-sm ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>
                © 2026 Muhammad Asad. All rights reserved. <br/>
                Crafted with React & Tailwind CSS v4.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
