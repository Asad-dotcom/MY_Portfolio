import React from 'react';
import Reveal from './Reveal';
import { useTheme } from '../context/ThemeContext';

const Projects = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const projects = [
    {
      title: 'Food Delivery Platform',
      description: 'A full-featured multi-role food delivery system with separate restaurant, customer, and admin interfaces.',
      tech: ['Vue 3', 'Quasar', 'Node.js', 'PostgreSQL', 'Prisma'],
      github: 'https://github.com/Husnain30/FoodPanda',
      live: null,
      image: '/foodpanda.png',
      color: 'from-orange-500 to-red-600'
    },
    {
      title: 'CryptoInsight',
      description: 'AI-powered crypto analysis platform combining real-time market data, news sentiment analysis, and risk scoring.',
      tech: ['Next.js 16', 'TypeScript', 'Tailwind v4', 'MongoDB', 'OpenAI', 'LangChain'],
      github: 'https://github.com/Ahmad633440/cryptoinsight',
      live: null,
      image: '/cryptoinsight.png',
      color: 'from-blue-600 to-indigo-700'
    },
    {
      title: 'OB Tracks',
      description: 'An internal Admin and OB (Order Book) tracking system designed to monitor and report on sales performance.',
      tech: ['React.js', 'Node.js', 'Express', 'MongoDB'],
      github: 'https://github.com/Asad-dotcom/OBProgess',
      live: null,
      image: '/obprogress.png',
      color: 'from-emerald-500 to-teal-600'
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <h2 className={`text-3xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Featured Works</h2>
            <p className={isDark ? 'text-slate-400' : 'text-slate-500'}>Transforming ideas into digital reality</p>
          </div>
          <a href="https://github.com/Asad-dotcom" target="_blank" className={`mt-4 md:mt-0 font-medium flex items-center gap-2 ${isDark ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-500'}`}>
            View all on GitHub 
            <span>→</span>
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <Reveal key={idx} delay={idx * 0.1}>
              <div className={`group relative border rounded-3xl overflow-hidden transition-all flex flex-col h-full ${
                isDark 
                  ? 'bg-slate-900/30 border-white/5 hover:border-white/10' 
                  : 'bg-white/60 border-slate-200 hover:border-indigo-300 shadow-sm hover:shadow-md'
              }`}>
                {/* Card Header */}
                <div className={`h-48 bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                  {project.image ? (
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <div className={`flex items-center justify-center h-full ${project.image ? 'hidden' : 'flex'}`}>
                    <p className="text-white font-bold opacity-20 text-4xl select-none">Project 0{idx+1}</p>
                  </div>
                  {/* Overlay Links */}
                  <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <a href={project.github} target="_blank" className="p-3 rounded-full bg-white text-slate-950 hover:bg-slate-200 transition-colors">
                      Repo
                    </a>
                    {project.live && (
                      <a href={project.live} target="_blank" className="p-3 rounded-full bg-indigo-600 text-white hover:bg-indigo-500 transition-colors">
                        Live
                      </a>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className={`text-xl font-bold mb-4 transition-colors ${
                    isDark ? 'text-white group-hover:text-indigo-400' : 'text-slate-900 group-hover:text-indigo-600'
                  }`}>
                    {project.title}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-6 flex-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t, i) => (
                      <span key={i} className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded ${
                        isDark ? 'text-slate-500 bg-slate-800/50' : 'text-slate-400 bg-slate-100'
                      }`}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
