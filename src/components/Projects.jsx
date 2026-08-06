import React from 'react';
import Reveal from './Reveal';
import { useTheme } from '../context/ThemeContext';

const Projects = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const projects = [
    {
      title: 'CryptoInsight',
      subtitle: 'Final Year Project',
      role: 'Full Stack Role',
      description: 'AI-powered crypto analysis platform combining real-time market data, news sentiment analysis, and risk scoring.',
      tech: ['Next.js 16', 'TypeScript', 'Tailwind v4', 'MongoDB Atlas', 'LangChain', 'OpenAI API', 'RAG'],
      highlights: [
        'Integrated CoinGecko & CryptoPanic APIs into a LangChain pipeline for sentiment scores & risk ratings.',
        'Built a RAG layer using vector embeddings (MongoDB Atlas) for semantic search across market events.',
        'Designed Next.js 16 App Router architecture with TypeScript & MongoDB for user portfolios.',
        'Implemented AI chat interface via Llama 3.3 API for natural-language market analysis.'
      ],
      github: 'https://github.com/Ahmad633440/cryptoinsight',
      live: null,
      image: '/cryptoinsight.png',
      color: 'from-blue-600 to-indigo-700'
    },
    {
      title: 'Food Delivery Platform',
      role: 'Frontend Role',
      description: 'Multi-role food delivery platform with restaurant dashboard, order workflows, and admin panel.',
      tech: ['Vue 3', 'Quasar', 'Node.js', 'PostgreSQL', 'Prisma'],
      highlights: [
        'Built restaurant dashboard with menu management, dynamic radius config, and live order tracking.',
        'Developed admin panel with real-time order monitoring, commission calculations, and payouts.',
        'Designed normalised PostgreSQL schema for menus, order lifecycles, and driver assignments.',
        'Implemented RBAC to segregate restaurant owner, admin, and customer permissions.'
      ],
      github: 'https://github.com/Husnain30/FoodPanda',
      live: null,
      image: '/foodpanda.png',
      color: 'from-orange-500 to-red-600'
    },
    {
      title: 'OB Tracks',
      subtitle: 'Order Book Tracking System',
      role: 'Full Stack Role',
      description: 'Order Book tracking system designed to monitor and report on sales performance metrics.',
      tech: ['Next.js', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'],
      highlights: [
        'Built dashboards for OB entries, sales activity, and team metrics with filterable tables & CSV export.',
        'Implemented sales categorization logic to flag orders by status for revenue pipeline visibility.',
        'Designed RESTful API layer with Express.js & PostgreSQL connected to Next.js via Prisma ORM.'
      ],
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
            <h2 className={`text-3xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Featured Projects</h2>
            <p className={isDark ? 'text-slate-400' : 'text-slate-500'}>Production-ready web applications & AI pipelines from my CV</p>
          </div>
          <a href="https://github.com/Asad-dotcom" target="_blank" rel="noopener noreferrer" className={`mt-4 md:mt-0 font-medium flex items-center gap-2 ${isDark ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-500'}`}>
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
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white text-slate-950 hover:bg-slate-200 transition-colors font-semibold text-sm">
                      Repository
                    </a>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-indigo-600 text-white hover:bg-indigo-500 transition-colors font-semibold text-sm">
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <div>
                      <h3 className={`text-xl font-bold transition-colors ${
                        isDark ? 'text-white group-hover:text-indigo-400' : 'text-slate-900 group-hover:text-indigo-600'
                      }`}>
                        {project.title}
                      </h3>
                      {project.subtitle && (
                        <span className={`text-xs ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>{project.subtitle}</span>
                      )}
                    </div>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      isDark ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'bg-indigo-50 text-indigo-600 border border-indigo-200'
                    }`}>
                      {project.role}
                    </span>
                  </div>
                  
                  <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {project.description}
                  </p>

                  {/* Highlights Bullet Points */}
                  <div className="mb-6 flex-1">
                    <ul className="space-y-1.5">
                      {project.highlights.map((item, i) => (
                        <li key={i} className={`text-xs flex items-start gap-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                          <span className="text-indigo-500 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-slate-700/20">
                    {project.tech.map((t, i) => (
                      <span key={i} className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        isDark ? 'text-slate-400 bg-slate-800/60' : 'text-slate-600 bg-slate-100'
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
