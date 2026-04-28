import React, { useMemo } from 'react';

const StarField = ({ theme }) => {
  const isDark = theme === 'dark';

  // Generate stars once using useMemo
  const stars = useMemo(() => {
    return Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: `${Math.random() * 2 + 1}px`,
      duration: `${Math.random() * 3 + 2}s`,
      delay: `${Math.random() * 5}s`,
      opacity: Math.random() * 0.5 + 0.3,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {/* Background Glows */}
      <div className={`absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] transition-colors duration-1000 ${
        isDark ? 'bg-indigo-500/10' : 'bg-indigo-500/5'
      }`}></div>
      <div className={`absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] rounded-full blur-[100px] transition-colors duration-1000 ${
        isDark ? 'bg-cyan-500/10' : 'bg-cyan-500/5'
      }`}></div>

      {/* CSS Animated Stars */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <div
            key={star.id}
            className={`absolute rounded-full animate-pulse`}
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              backgroundColor: isDark ? '#e0e7ff' : '#6366f1',
              opacity: isDark ? star.opacity : star.opacity * 0.4,
              animationDuration: star.duration,
              animationDelay: star.delay,
              boxShadow: isDark ? `0 0 10px rgba(224, 231, 255, 0.8)` : 'none',
            }}
          />
        ))}
      </div>

      {/* Subtle Shooting Star CSS Animation */}
      <div className="absolute inset-0">
        <div className="shooting-star"></div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shoot {
          0% { transform: translateX(0) translateY(0) rotate(35deg) scale(0); opacity: 0; }
          10% { transform: translateX(0) translateY(0) rotate(35deg) scale(1); opacity: 1; }
          90% { transform: translateX(300px) translateY(210px) rotate(35deg) scale(1); opacity: 0; }
          100% { transform: translateX(300px) translateY(210px) rotate(35deg) scale(0); opacity: 0; }
        }
        .shooting-star {
          position: absolute;
          top: 20%;
          left: 10%;
          width: 100px;
          height: 1px;
          background: linear-gradient(90deg, ${isDark ? '#a5b4fc' : '#6366f1'}, transparent);
          animation: shoot 10s ease-in-out infinite;
          opacity: 0;
        }
      `}} />
    </div>
  );
};

export default StarField;
