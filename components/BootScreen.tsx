
import React, { useState, useEffect } from 'react';

interface BootScreenProps {
  onComplete: () => void;
}

const BootScreen: React.FC<BootScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const next = prev + (Math.random() * 5);
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return next;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="h-full w-full bg-black flex flex-col items-center justify-center p-4">
      <div className="flex flex-col items-center animate-fade-in">
        <div className="mb-16 transform scale-150 flex flex-col items-center">
          <img src="https://i.imgur.com/kJ0EYP1.png" alt="Boot Logo" className="w-20 h-20 object-contain brightness-200" />
        </div>
        
        <div className="w-64 h-1.5 bg-white/20 rounded-full overflow-hidden border border-white/5 shadow-[0_0_20px_rgba(255,255,255,0.05)]">
          <div 
            className="h-full bg-white transition-all duration-300 ease-out shadow-[0_0_15px_rgba(255,255,255,0.5)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      
      <div className="absolute bottom-12 text-[10px] font-bold text-white/20 uppercase tracking-[0.5em]">
        WebOS 3 Release | 3.0 • Secure Virtualized Kernel
      </div>
    </div>
  );
};

export default BootScreen;