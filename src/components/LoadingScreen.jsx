import React, { useEffect, useState } from 'react';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => onComplete(), 500); // brief pause at 100%
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5; // increment by 5-20%
      });
    }, 150);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-navy-900 flex flex-col items-center justify-center z-50">
      <div className="relative">
        <h1 className="text-4xl md:text-6xl font-serif text-white tracking-widest uppercase animus-text select-none">
          Loading Memory
        </h1>
        <div className="absolute top-0 left-0 w-full h-full bg-white opacity-10 animate-pulse pointer-events-none"></div>
      </div>
      
      <div className="mt-8 w-64 md:w-96 h-1 bg-navy-700 relative overflow-hidden">
        <div 
          className="absolute top-0 left-0 h-full bg-gold transition-all duration-200 ease-out"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      <div className="mt-2 text-gold-dark font-mono text-sm tracking-widest">
        {Math.min(progress, 100)}% SYNCED
      </div>
    </div>
  );
};

export default LoadingScreen;
