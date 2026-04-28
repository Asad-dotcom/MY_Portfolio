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
          <h2 className={`text-3xl font-bold mb-16 text-center ${isDark ? 'text-white' : 'text-slate-900'}`}>Academic Background</h2>
          
          <div className="max-w-4xl mx-auto space-y-8">
            {[
              {
                degree: 'Bachelor of Science in Computer Science (BSCS)',
                institution: 'Government Graduate College of Science, Lahore',
                period: 'Aug 2022 – Present (8th Semester)',
                details: 'Focusing on core computer science principles, software engineering, and full-stack development.'
              },
              {
                degree: 'Intermediate in Computer Science (ICS)',
                institution: 'Government Graduate College of Science, Lahore',
                period: '2020 – 2022',
                details: 'Studied core computing concepts, programming fundamentals, and mathematics.'
              },
              {
                degree: 'Matriculation (Science)',
                institution: 'Government Pilot Secondary School, Lahore',
                period: '2018 – 2020',
                details: 'Foundational science and mathematics education.'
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
                    <p className={`mt-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{edu.details}</p>
                  </div>
                  <div className="hidden md:block">
                     <div className={`w-12 h-12 rounded-xl border flex items-center justify-center text-2xl ${
                       isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                     }`}>
                       {idx === 0 ? '🎓' : '🏫'}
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
