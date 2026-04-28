import React from 'react';
import Reveal from './Reveal';
import { useTheme } from '../context/ThemeContext';

const About = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section id="about" className={`py-20 ${isDark ? 'bg-slate-950/50' : 'bg-slate-100/50'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="max-w-4xl mx-auto">
          <h2 className={`text-3xl font-bold mb-8 flex items-center gap-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            <span className="h-px w-12 bg-indigo-500/50"></span>
            About Me
          </h2>
          <div className={`space-y-6 text-lg leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            <p>
              I am a <span className={`font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>Full Stack Developer</span> and 8th-semester BSCS student with hands-on experience in building 
              responsive, scalable web applications. My proficiency spans from crafting polished frontends with 
              <span className={isDark ? 'text-indigo-400' : 'text-indigo-600'}> React and Vue.js</span> to designing robust backends with 
              <span className={isDark ? 'text-cyan-400' : 'text-cyan-600'}> Node.js and PostgreSQL</span>.
            </p>
            <p>
              I am eager to contribute to a forward-thinking team and deliver production-grade solutions. 
              My experience includes working with modern technologies like Next.js, TypeScript, and various ORMs like Prisma.
            </p>
            <p>
              Currently pursuing my <span className={isDark ? 'text-white' : 'text-slate-900'}>Bachelor of Science in Computer Science</span> at 
              <span className={isDark ? 'text-white' : 'text-slate-900'}> Government Graduate College of Science, Lahore</span>, I am focused on 
              bridging the gap between academic theory and practical software engineering.
            </p>
          </div>
          
          <div className={`mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 border-t pt-12 ${isDark ? 'border-white/5' : 'border-slate-200'}`}>
            <div>
              <p className={`font-bold text-2xl mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>2026</p>
              <p className={`text-sm italic ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Operations @ Family Business</p>
            </div>
            <div>
              <p className={`font-bold text-2xl mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>2025</p>
              <p className={`text-sm italic ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Vue.js Trainee @ Dev Studio</p>
            </div>
            <div>
              <p className={`font-bold text-2xl mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>BSCS</p>
              <p className={`text-sm italic ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>8th Semester</p>
            </div>
            <div>
              <p className={`font-bold text-2xl mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>Full Stack</p>
              <p className={`text-sm italic ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Core Expertise</p>
            </div>
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
