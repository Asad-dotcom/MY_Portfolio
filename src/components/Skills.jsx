import React from 'react';
import Reveal from './Reveal';
import { useTheme } from '../context/ThemeContext';

const Skills = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const skillCategories = [
    {
      title: 'Frontend',
      skills: ['React.js', 'Vue.js (Quasar)', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'JavaScript'],
      icon: '🎨'
    },
    {
      title: 'Backend & DB',
      skills: ['Node.js', 'RESTful API', 'PostgreSQL', 'MySQL', 'MongoDB', 'Prisma ORM'],
      icon: '⚙️'
    },
    {
      title: 'AI & Tools',
      skills: ['Vercel AI SDK', 'Google Gemini API', 'LangChain', 'Git', 'GitHub', 'Vercel', 'Agile / Scrum'],
      icon: '🛠️'
    },
    {
      title: 'Fundamentals',
      skills: ['C', 'C++', 'OOP', 'Data Structures', 'Algorithms'],
      icon: '🧠'
    }
  ];

  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className={`text-3xl font-bold mb-16 text-center ${isDark ? 'text-white' : 'text-slate-900'}`}>Technical Arsenal</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, idx) => (
            <Reveal key={idx} delay={idx * 0.1}>
              <div className={`border p-8 rounded-3xl transition-all group h-full ${
                isDark 
                  ? 'bg-slate-900/40 border-white/5 hover:border-indigo-500/20' 
                  : 'bg-white/60 border-slate-200 hover:border-indigo-400/40 shadow-sm hover:shadow-md'
              }`}>
                <div className="text-3xl mb-6 grayscale group-hover:grayscale-0 transition-all">{category.icon}</div>
                <h3 className={`text-xl font-bold mb-6 uppercase tracking-wider text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <span key={i} className={`px-3 py-1.5 rounded-xl border text-sm transition-all cursor-default text-center flex-1 min-w-[80px] ${
                      isDark 
                        ? 'bg-white/5 border-white/5 text-slate-400 hover:text-indigo-400 hover:border-indigo-400/30' 
                        : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-indigo-600 hover:border-indigo-400/40'
                    }`}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
