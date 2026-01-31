
import React from 'react';

const AboutApp: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const iconUrl = 'https://i.imgur.com/JPuI0WR.png';

  const SpecItem = ({ label, value }: { label: string; value: string }) => (
    <div className={`flex justify-between items-center py-2.5 px-1 border-b last:border-0 ${theme === 'dark' ? 'border-white/10' : 'border-black/10'}`}>
      <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${theme === 'dark' ? 'text-white/40' : 'text-black/40'}`}>
        {label}
      </span>
      <span className={`text-[12px] font-bold ${theme === 'dark' ? 'text-white/90' : 'text-black/80'}`}>
        {value}
      </span>
    </div>
  );

  return (
    <div className={`h-full flex flex-col items-center p-6 overflow-y-auto custom-scrollbar relative transition-colors duration-500 ${theme === 'dark' ? 'bg-black/20' : 'bg-white/10'} backdrop-blur-3xl`}>
      <div className={`absolute top-[-20%] left-[-20%] w-64 h-64 blur-[100px] rounded-full pointer-events-none transition-colors ${theme === 'dark' ? 'bg-blue-600/20' : 'bg-blue-400/20'}`} />
      <div className={`absolute bottom-[-10%] right-[-10%] w-64 h-64 blur-[100px] rounded-full pointer-events-none transition-colors ${theme === 'dark' ? 'bg-purple-600/20' : 'bg-purple-400/20'}`} />

      <div className="w-full max-w-[320px] animate-fade-in flex flex-col items-center pb-12 relative z-10">
        <div className="w-24 h-24 mb-6 mt-4 transition-transform hover:scale-105 drop-shadow-2xl">
          <div className={`w-full h-full rounded-[2rem] p-4 flex items-center justify-center shadow-xl backdrop-blur-md border ${theme === 'dark' ? 'bg-white/10 border-white/20' : 'bg-white/80 border-white/40'}`}>
            <img src={iconUrl} className="w-full h-full object-contain" alt="About WebOS" />
          </div>
        </div>
        
        <div className="text-center mb-6">
          <h1 className={`text-[22px] font-black tracking-tight flex flex-col items-center justify-center gap-1 leading-tight transition-colors ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
            WebOS 3 Release <span className="text-blue-500 text-[16px]">3.0</span>
          </h1>
          <p className={`text-[10px] font-bold uppercase tracking-[0.3em] mt-1.5 transition-colors ${theme === 'dark' ? 'text-white/40' : 'text-black/40'}`}>
            Next-Gen Architecture Preview
          </p>
        </div>
        
        <div className={`w-full rounded-[2.5rem] p-6 backdrop-blur-2xl border shadow-xl mb-8 transition-colors ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white/60 border-white/40'}`}>
          <div className="space-y-0.5">
            <SpecItem label="Chip" value="Cookies Quantum G3 (Release)" />
            <SpecItem label="Memory" value="32 GB Unified LPDDR5" />
            <SpecItem label="Graphics" value="Metal 4.0 Core Graphics" />
            <SpecItem label="Kernel" value="Darwin 24.1.0 (WebOS Native)" />
            <SpecItem label="Serial" value="WOS-2025-RELEASE-300" />
          </div>
        </div>

        <div className="flex gap-3 w-full mb-10">
          <button className="flex-1 py-3 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/30 hover:brightness-110 active:scale-95 transition-all">
            System Report
          </button>
          <button className={`flex-1 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border backdrop-blur-sm transition-all active:scale-95 ${theme === 'dark' ? 'bg-white/10 border-white/10 text-white hover:bg-white/20' : 'bg-black/5 border-black/10 text-black hover:bg-black/10'}`}>
            Update...
          </button>
        </div>
        
        <div className={`text-[9px] font-black uppercase tracking-[0.2em] text-center leading-relaxed transition-colors ${theme === 'dark' ? 'text-white/20' : 'text-black/30'}`}>
          ™ and © 2025 WebOS Laboratories.<br/>
          <span className="opacity-60">Designed in California.</span>
        </div>
      </div>
    </div>
  );
};

export default AboutApp;