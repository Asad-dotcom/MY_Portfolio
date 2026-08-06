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
                I am a <span className={`font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>Full Stack Developer</span> and <span className={`font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>BSCS Graduate</span> (CGPA 3.17/4.00) from Government Graduate College of Science, Lahore. I have hands-on experience building responsive, scalable web applications end-to-end — from polished frontends with <span className={isDark ? 'text-indigo-400' : 'text-indigo-600'}>React, Vue.js, and Next.js</span>, to robust backends with <span className={isDark ? 'text-cyan-400' : 'text-cyan-600'}>Node.js, Express, and PostgreSQL</span>.
              </p>
              <p>
                I specialize in full-stack Next.js development (API routes, server actions, SSR, Prisma ORM) and have delivered freelance and collaborative projects, owning the full development lifecycle from requirements gathering through deployment.
              </p>
              <p>
                Currently, I am actively expanding into <span className={isDark ? 'text-white' : 'text-slate-900'}>AI/ML engineering</span>, focusing on LangChain agentic pipelines, RAG architectures with vector databases (MongoDB Atlas), and LLM integrations.
              </p>
            </div>
            
            <div className={`mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 border-t pt-12 ${isDark ? 'border-white/5' : 'border-slate-200'}`}>
              <div>
                <p className={`font-bold text-2xl mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>3.17</p>
                <p className={`text-sm italic ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>CGPA / 4.00 (BSCS)</p>
              </div>
              <div>
                <p className={`font-bold text-2xl mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>Next.js & AI</p>
                <p className={`text-sm italic ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>RAG & LangChain</p>
              </div>
              <div>
                <p className={`font-bold text-2xl mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>Full Stack</p>
                <p className={`text-sm italic ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>React, Vue & Node</p>
              </div>
              <div>
                <p className={`font-bold text-2xl mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>Available</p>
                <p className={`text-sm italic ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Immediate Joiner</p>
              </div>
            </div>

            {/* Currently Learning & Additional Info */}
            <div className="mt-12 space-y-4">
              <h3 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>Currently Learning & Additional Info</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className={`border p-6 rounded-2xl ${isDark ? 'bg-slate-900/40 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <p className={`text-xs uppercase tracking-wider font-bold mb-2 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>🤖 AI / ML Focus</p>
                  <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>LangChain (agentic pipelines, tool-calling workflows), RAG (chunking strategies, embedding models, vector stores), Prompt Engineering & Fine-tuning.</p>
                </div>
                <div className={`border p-6 rounded-2xl ${isDark ? 'bg-slate-900/40 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <p className={`text-xs uppercase tracking-wider font-bold mb-2 ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`}>⚡ Advanced Tech</p>
                  <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Advanced TypeScript (generics, utility types, type-safe API design).</p>
                </div>
                <div className={`border p-6 rounded-2xl ${isDark ? 'bg-slate-900/40 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <p className={`text-xs uppercase tracking-wider font-bold mb-2 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>🌐 Languages & Work Mode</p>
                  <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}><strong>Languages:</strong> Urdu (Native), English (Professional)<br/><strong>Work Mode:</strong> On-site / Remote / Hybrid</p>
                </div>
                <div className={`border p-6 rounded-2xl ${isDark ? 'bg-slate-900/40 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <p className={`text-xs uppercase tracking-wider font-bold mb-2 ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`}>💡 Interests</p>
                  <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Open Source, UI/UX Design, Database Design, Full-Stack Architecture.</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
