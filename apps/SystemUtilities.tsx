import React, { useState, useEffect } from 'react';
import { Terminal, Camera, Clock, Music, Wifi, Sliders, Shield, Database, Layout } from 'lucide-react';

const Console: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const [logs, setLogs] = useState<string[]>([]);
  
  useEffect(() => {
    const initial = [
      '[SYSTEM] Booting virtual kernel...',
      '[OK] Security policy applied.',
      '[WARN] Virtualized GPU latency detected.',
      '[INFO] Syncing user profile "Seb" with cloud vault.',
      '[DEBUG] WebSocket connection established.'
    ];
    setLogs(initial);
    const interval = setInterval(() => {
      const msgs = ['[INFO] GC sweep complete.', '[DEBUG] Heartbeat sent.', '[SYSTEM] Updating activity sensors.'];
      setLogs(prev => [...prev.slice(-20), msgs[Math.floor(Math.random() * msgs.length)]]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`h-full flex flex-col font-mono text-[11px] p-4 ${theme === 'dark' ? 'bg-[#1e1e1e] text-zinc-400' : 'bg-white text-zinc-600'}`}>
       <div className="flex-1 overflow-y-auto custom-scrollbar space-y-0.5">
          {logs.map((log, i) => (
             <div key={i} className="flex gap-4 border-b border-current opacity-10 py-1 last:border-0">
                <span className="opacity-40">{new Date().toLocaleTimeString()}</span>
                <span className={log.includes('SYSTEM') ? 'text-blue-500 font-bold' : log.includes('WARN') ? 'text-orange-500' : ''}>{log}</span>
             </div>
          ))}
       </div>
    </div>
  );
};

const Screenshot: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const [flash, setFlash] = useState(false);
  const takeShot = () => {
    setFlash(true);
    setTimeout(() => setFlash(false), 100);
    alert('Screenshot captured and saved to Desktop!');
  };

  return (
    <div className={`h-full flex flex-col items-center justify-center p-10 ${theme === 'dark' ? 'bg-[#0a0a0a] text-white' : 'bg-[#f5f5f7] text-black'}`}>
       {flash && <div className="fixed inset-0 bg-white z-[9999] pointer-events-none" />}
       <div className="w-full max-w-sm flex flex-col items-center gap-8 animate-fade-in">
          <div className="w-24 h-24 rounded-[2rem] bg-gradient-to-tr from-blue-500 to-indigo-700 flex items-center justify-center shadow-2xl">
             <Camera size={48} className="text-white" />
          </div>
          <h2 className="text-3xl font-black tracking-tighter text-center">Capture Tool</h2>
          <div className={`p-6 rounded-[2.5rem] w-full grid grid-cols-3 gap-4 border ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white shadow-xl'}`}>
             <button onClick={takeShot} className="flex flex-col items-center gap-2 group"><div className="p-3 rounded-2xl bg-black/5 group-hover:bg-blue-600 group-hover:text-white transition-all"><Layout size={20}/></div><span className="text-[9px] font-black uppercase">Screen</span></button>
             <button onClick={takeShot} className="flex flex-col items-center gap-2 group"><div className="p-3 rounded-2xl bg-black/5 group-hover:bg-blue-600 group-hover:text-white transition-all"><Database size={20}/></div><span className="text-[9px] font-black uppercase">Window</span></button>
             <button onClick={takeShot} className="flex flex-col items-center gap-2 group"><div className="p-3 rounded-2xl bg-black/5 group-hover:bg-blue-600 group-hover:text-white transition-all"><Sliders size={20}/></div><span className="text-[9px] font-black uppercase">Area</span></button>
          </div>
       </div>
    </div>
  );
};

const TimeMachine: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => (
  <div className={`h-full flex flex-col items-center justify-center p-10 relative overflow-hidden ${theme === 'dark' ? 'bg-gradient-to-tr from-blue-900 via-black to-purple-900 text-white' : 'bg-indigo-50 text-indigo-900'}`}>
      <div className="absolute inset-0 opacity-20 pointer-events-none">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-current rounded-full animate-pulse" />
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-current rounded-full animate-pulse" style={{animationDelay: '1s'}} />
      </div>
      <div className="relative z-10 text-center space-y-6">
          <Clock size={80} className="mx-auto drop-shadow-2xl" />
          <h2 className="text-4xl font-black tracking-tighter">Time Machine</h2>
          <p className="text-sm font-medium opacity-60 max-w-xs mx-auto">Travel through time to recover lost versions of your files and system states.</p>
          <button className="px-10 py-4 bg-white text-blue-600 rounded-3xl font-black uppercase tracking-widest text-xs shadow-2xl transition-transform hover:scale-110 active:scale-95">Enter Time Flow</button>
      </div>
  </div>
);

const AudioMIDI: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => (
  <div className={`h-full flex flex-col p-6 ${theme === 'dark' ? 'bg-[#1e1e1e] text-white' : 'bg-[#efeff4] text-black'}`}>
     <div className="mb-10"><h2 className="text-2xl font-black tracking-tighter">Audio Devices</h2><p className="text-[10px] font-bold opacity-40 uppercase tracking-widest">Configuration Manager</p></div>
     <div className="space-y-4">
        {[ { name: 'Virtual Core Audio', in: 0, out: 2 }, { name: 'WebOS Speakers', in: 0, out: 4 }, { name: 'System Microphone', in: 1, out: 0 } ].map(d => (
           <div key={d.name} className={`p-4 rounded-2xl border flex items-center justify-between ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-black/5 shadow-sm'}`}>
              <div className="flex items-center gap-4">
                 <div className="p-2 rounded-xl bg-blue-500/20 text-blue-500"><Music size={20}/></div>
                 <div><p className="text-[13px] font-bold">{d.name}</p><p className="text-[10px] opacity-40">{d.in} Ins / {d.out} Outs</p></div>
              </div>
              <button className="px-3 py-1.5 bg-black/5 rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-black/10">Configure</button>
           </div>
        ))}
     </div>
  </div>
);

export default { Console, Screenshot, TimeMachine, AudioMIDI };