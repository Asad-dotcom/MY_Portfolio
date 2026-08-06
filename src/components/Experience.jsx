import React from 'react';
import Reveal from './Reveal';
import { useTheme } from '../context/ThemeContext';

const Experience = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const experiences = [
    {
      role: 'Freelance Full Stack Developer',
      company: 'Freelance & Collaborative Projects',
      location: 'Lahore, Pakistan',
      period: 'Aug 2026 – Present',
      points: [
        'Delivered full-stack web applications for freelance clients and collaborative, friend-led projects, owning the process from requirements gathering through deployment.',
        'Built responsive, production-ready frontends with React, Vue.js, and Next.js, paired with Node.js/Express and PostgreSQL/MongoDB backends.',
        'Independently managed end-to-end project lifecycles, including client communication, feature scoping, and iterative delivery under tight timelines.',
        'Collaborated with peer developers on shared codebases, applying Git workflows, code reviews, and agile-style task coordination.'
      ],
      color: 'indigo'
    },
    {
      role: 'Frontend Vue.js Developer – Trainee',
      company: 'Developer Studio',
      location: 'Lahore, Pakistan',
      period: 'Jun 2025 – Sep 2025',
      points: [
        'Mastered Vue.js component architecture, Pinia/Vuex state management, and Quasar Framework for cross-platform UI development.',
        'Built and deployed a responsive e-commerce front-end prototype using Vue.js and Tailwind CSS with mobile-first design principles.',
        'Integrated REST APIs with async/await, managing loading states, error boundaries, and optimistic UI updates.',
        'Strengthened Git-based workflows via agile team simulations, code reviews, and iterative feature delivery.'
      ],
      color: 'cyan'
    }
  ];

  return (
    <section id="experience" className={`py-20 ${isDark ? 'bg-slate-950/50' : 'bg-slate-100/50'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <h2 className={`text-3xl font-bold mb-16 text-center ${isDark ? 'text-white' : 'text-slate-900'}`}>Professional Path</h2>
        
        <div className="max-w-4xl mx-auto space-y-12">
          {experiences.map((exp, idx) => (
            <Reveal key={idx} delay={idx * 0.1}>
              <div className={`relative pl-8 border-l pb-12 last:pb-0 ${isDark ? 'border-white/5' : 'border-slate-200'}`}>
                {/* Timeline Dot */}
                <div className={`absolute left-[-9px] top-0 w-4 h-4 rounded-full border-2 ${
                  isDark ? 'bg-slate-950' : 'bg-slate-50'
                } ${exp.color === 'indigo' ? 'border-indigo-500' : 'border-cyan-500'}`}></div>
                
                <div className={`border p-8 rounded-3xl transition-all ${
                  isDark 
                    ? 'bg-slate-900/40 border-white/5 hover:border-white/10' 
                    : 'bg-white/60 border-slate-200 hover:border-indigo-300'
                }`}>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{exp.role}</h3>
                      <p className={`font-medium ${exp.color === 'indigo' 
                        ? (isDark ? 'text-indigo-400' : 'text-indigo-600') 
                        : (isDark ? 'text-cyan-400' : 'text-cyan-600')
                      }`}>{exp.company}</p>
                    </div>
                    <div className="text-right">
                      <p className={`font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{exp.period}</p>
                      <p className={`text-sm ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{exp.location}</p>
                    </div>
                  </div>
                  
                  <ul className="space-y-3">
                    {exp.points.map((point, i) => (
                      <li key={i} className={`flex items-start gap-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                          exp.color === 'indigo' ? 'bg-indigo-500' : 'bg-cyan-500'
                        }`}></span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
