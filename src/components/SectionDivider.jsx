import React from 'react';
import { useTheme } from '../context/ThemeContext';

const SectionDivider = ({ type = 'wave', className = '' }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  if (type === 'slanted') {
    return (
      <div className={`relative h-16 md:h-24 overflow-hidden ${className}`}>
        <div className={`absolute inset-0 transform skew-y-2 origin-left scale-110 ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}></div>
      </div>
    );
  }

  if (type === 'wave') {
    return (
      <div className={`relative w-full overflow-hidden leading-[0] ${className}`}>
        <svg className="relative block w-[calc(100%+1.3px)] h-16 md:h-24" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill={isDark ? '#020617' : '#f8fafc'}></path>
        </svg>
      </div>
    );
  }

  return null;
};

export default SectionDivider;
