import React from 'react';
import asadImg from '../assets/muhammad-asad.jpeg';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const Hero = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section id="hero" className="pt-32 pb-20 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 text-center md:text-left"
          >
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6 ${
              isDark 
                ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-400' 
                : 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-600'
            }`}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Available Immediately
            </div>
            <h1 className={`text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1] ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Full Stack <br />
              <span className={`bg-gradient-to-r bg-clip-text text-transparent ${
                isDark ? 'from-indigo-400 via-purple-400 to-cyan-400' : 'from-indigo-600 via-purple-600 to-cyan-600'
              }`}>
                Developer & AI Enthusiast
              </span>
            </h1>
            <p className={`text-lg mb-10 max-w-2xl leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Hi, I'm <span className={`font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>Muhammad Asad</span>. Full Stack Developer 
              and BSCS graduate with hands-on experience building responsive, scalable web applications end-to-end — from polished frontends with React, Vue.js, and Next.js to robust backends with Node.js, Express, and PostgreSQL. Actively expanding into AI/ML engineering, including LangChain, RAG pipelines, and vector database integrations.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <a href="#projects" className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-indigo-500/20 transition-all hover:scale-105 active:scale-95">
                Explore Work
              </a>
              <a href="mailto:asad209673@gmail.com" className={`px-8 py-4 rounded-2xl font-bold backdrop-blur-sm transition-all active:scale-95 ${
                isDark 
                  ? 'bg-white/5 hover:bg-white/10 border border-white/10 text-white' 
                  : 'bg-slate-900/5 hover:bg-slate-900/10 border border-slate-300 text-slate-800'
              }`}>
                Contact Me
              </a>
              <a href="/Muhammad_Asad_CV.pdf" download className={`px-8 py-4 rounded-2xl font-bold transition-all active:scale-95 flex items-center gap-2 ${
                isDark 
                  ? 'bg-indigo-600/10 hover:bg-indigo-600/20 border border-indigo-500/20 text-indigo-400' 
                  : 'bg-indigo-600/10 hover:bg-indigo-600/20 border border-indigo-500/30 text-indigo-600'
              }`}>
                <span>📄</span> Download CV
              </a>
            </div>
            
            {/* Social Links */}
            <div className={`mt-12 flex justify-center md:justify-start gap-6 transition-all ${
              isDark ? 'grayscale opacity-50 hover:grayscale-0 hover:opacity-100' : 'opacity-60 hover:opacity-100'
            }`}>
              <a href="https://github.com/Asad-dotcom" target="_blank" rel="noopener noreferrer" className={`transition-colors ${isDark ? 'hover:text-white' : 'hover:text-indigo-600'}`}>GitHub</a>
              <a href="https://linkedin.com/in/muhammad-asad-1bba8b395" target="_blank" rel="noopener noreferrer" className={`transition-colors ${isDark ? 'hover:text-white' : 'hover:text-indigo-600'}`}>LinkedIn</a>
              <a href="https://my-portfolio-gold-two-19.vercel.app" target="_blank" rel="noopener noreferrer" className={`transition-colors ${isDark ? 'hover:text-white' : 'hover:text-indigo-600'}`}>Portfolio</a>
            </div>
        </motion.div>

          {/* Right Image */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="flex-1 relative group"
          >
            <div className={`absolute -inset-1 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-3xl blur transition duration-1000 ${
              isDark ? 'opacity-25 group-hover:opacity-40' : 'opacity-15 group-hover:opacity-30'
            }`}></div>
            <div className={`relative aspect-square md:aspect-auto md:h-[500px] w-full border rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 ${
              isDark 
                ? 'bg-slate-900 border-white/10 group-hover:border-indigo-500/30' 
                : 'bg-white border-slate-200 group-hover:border-indigo-400/40'
            }`}>
              <img 
                src={asadImg} 
                alt="Muhammad Asad" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
              />
              <div className={`absolute inset-0 bg-gradient-to-t via-transparent to-transparent opacity-60 ${
                isDark ? 'from-slate-950' : 'from-white'
              }`}></div>
            </div>
            
            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className={`absolute -bottom-6 -left-6 backdrop-blur-xl border p-4 rounded-2xl shadow-xl hidden md:block ${
                isDark ? 'bg-slate-900/80 border-white/10' : 'bg-white/80 border-slate-200'
              }`}
            >
               <p className={`text-xs mb-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Status</p>
               <p className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>BSCS Graduate</p>
            </motion.div>
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className={`absolute top-10 -right-6 backdrop-blur-xl border p-4 rounded-2xl shadow-xl hidden md:block ${
                isDark ? 'bg-slate-900/80 border-white/10' : 'bg-white/80 border-slate-200'
              }`}
            >
               <p className={`text-xs mb-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Specialization</p>
               <p className={`text-lg font-bold ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>Next.js & AI</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className={`absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] ${
          isDark ? 'bg-indigo-500/10' : 'bg-indigo-400/10'
        }`}></div>
        <div className={`absolute bottom-[20%] right-[-5%] w-[30%] h-[30%] rounded-full blur-[100px] ${
          isDark ? 'bg-cyan-500/10' : 'bg-cyan-400/10'
        }`}></div>
      </div>
    </section>
  );
};

export default Hero;
