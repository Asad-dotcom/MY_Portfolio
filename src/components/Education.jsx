import React from 'react';
import Reveal from './Reveal';
import { useTheme } from '../context/ThemeContext';

const Education = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section id="education" className={`py-20 ${isDark ? 'bg-slate-950/50' : 'bg-slate-100/50'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <Reveal delay={0.1}>
          <h2 className={`text-3xl font-bold mb-16 text-center ${isDark ? 'text-white' : 'text-slate-900'}`}>Education & Certifications</h2>
          
          <div className="max-w-4xl mx-auto space-y-8">
            {[
              {
                degree: 'BSCS (Bachelor of Science in Computer Science) — CGPA 3.17/4.00',
                institution: 'Govt. Graduate College of Science, Lahore',
                period: 'Aug 2022 – 2026',
                details: 'Core computer science principles, software engineering, database design, full-stack web development & AI/ML integration.'
              },
              {
                degree: 'Frontend Vue.js Developer Certificate',
                institution: 'Developer Studio',
                period: 'Jun – Sep 2025',
                details: 'Specialized certificate mastering Vue.js 3 component architecture, Pinia/Vuex state management, and Quasar Framework.'
              },
              {
                degree: 'ICS (Intermediate in Computer Science)',
                institution: 'Govt. Graduate College of Science, Lahore',
                period: '2020 – 2022',
                details: 'Studied computing fundamentals, programming languages, physics, and mathematics.'
              },
              {
                degree: 'Matriculation (Science)',
                institution: 'Govt. Pilot Secondary School, Lahore',
                period: '2018 – 2020',
                details: 'Foundational secondary science and mathematics education.'
              }
            ].map((edu, idx) => (
              <div key={idx} className={`relative group border p-8 rounded-3xl transition-all ${
                isDark 
                  ? 'bg-slate-900/40 border-white/5 hover:border-white/10' 
                  : 'bg-white/60 border-slate-200 hover:border-indigo-300 shadow-sm hover:shadow-md'
              }`}>
                <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                  <div>
                    <h3 className={`text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{edu.degree}</h3>
                    <p className={`font-medium ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>{edu.institution}</p>
                    <p className={`mt-2 text-sm ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{edu.period}</p>
                    <p className={`mt-4 text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{edu.details}</p>
                  </div>
                  <div className="hidden md:block">
                     <div className={`w-12 h-12 rounded-xl border flex items-center justify-center text-2xl ${
                       isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                     }`}>
                       {idx === 0 ? '🎓' : idx === 1 ? '📜' : '🏫'}
                     </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Education;
