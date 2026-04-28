import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.button
      onClick={toggleTheme}
      className={`
        relative w-14 h-7 rounded-full p-1 transition-all duration-500 cursor-pointer
        ${isDark 
          ? 'bg-indigo-600/30 border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.2)]' 
          : 'bg-amber-400/30 border border-amber-400/40 shadow-[0_0_15px_rgba(251,191,36,0.2)]'
        }
      `}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <motion.div
        className={`
          w-5 h-5 rounded-full flex items-center justify-center text-xs
          ${isDark
            ? 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]'
            : 'bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]'
          }
        `}
        animate={{ x: isDark ? 0 : 26 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      >
        {isDark ? '🌙' : '☀️'}
      </motion.div>
    </motion.button>
  );
};

export default ThemeToggle;
