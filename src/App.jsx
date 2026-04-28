import React from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Footer from './components/Footer';
import SectionDivider from './components/SectionDivider';
import StarField from './components/StarField';

function AppContent() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className={`min-h-screen transition-colors duration-500 overflow-x-hidden ${
      isDark 
        ? 'bg-[#020617] text-slate-200 selection:bg-indigo-500/30 selection:text-indigo-200' 
        : 'bg-slate-50 text-slate-800 selection:bg-indigo-500/20 selection:text-indigo-800'
    }`}>
      <StarField theme={theme} />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <SectionDivider type="slanted" className="-mt-12 z-10" />
          <About />
          <SectionDivider type="wave" className="bg-slate-950/50" />
          <Experience />
          <SectionDivider type="slanted" className="bg-slate-950/50 -mt-8" />
          <Projects />
          <Skills />
          <SectionDivider type="wave" />
          <Education />
        </main>
        <Footer />
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
