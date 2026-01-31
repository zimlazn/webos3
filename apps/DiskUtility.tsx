import React, { useState } from 'react';
import { HardDrive, Search, RefreshCw, Info, PieChart, ShieldCheck } from 'lucide-react';

const DiskUtility: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const [isRunningFirstAid, setIsRunningFirstAid] = useState(false);
  const [progress, setProgress] = useState(0);

  const runFirstAid = () => {
    setIsRunningFirstAid(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsRunningFirstAid(false), 500);
          return 100;
        }
        return p + 5;
      });
    }, 100);
  };

  return (
    <div className={`h-full flex overflow-hidden ${theme === 'dark' ? 'bg-[#1e1e1e] text-white' : 'bg-[#efeff4] text-black'}`}>
      <div className={`w-56 border-r flex flex-col p-4 space-y-4 shrink-0 ${theme === 'dark' ? 'bg-black/10 border-white/5' : 'bg-black/5 border-black/5'}`}>
         <h3 className="text-[10px] font-black uppercase tracking-widest opacity-30 px-2">Internal</h3>
         <button className="w-full flex items-center gap-3 px-3 py-2 bg-blue-600 text-white rounded-xl shadow-lg">
            <HardDrive size={18} />
            <div className="text-left"><p className="text-[12px] font-bold leading-none mb-1">WebOS SSD</p><p className="text-[10px] opacity-60">128 GB Disk</p></div>
         </button>
         <div className="h-[1px] bg-current opacity-10 mx-2" />
         <h3 className="text-[10px] font-black uppercase tracking-widest opacity-30 px-2">Volumes</h3>
         <button className="w-full flex items-center gap-3 px-3 py-2 hover:bg-black/5 rounded-xl opacity-60">
            <HardDrive size={18} className="text-blue-500" />
            <div className="text-left"><p className="text-[12px] font-bold leading-none mb-1">System Data</p><p className="text-[10px] opacity-60">APFS Volume</p></div>
         </button>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className={`h-12 border-b flex items-center px-6 gap-6 shrink-0 ${theme === 'dark' ? 'bg-black/10 border-white/5' : 'bg-white border-black/5'}`}>
           <button onClick={runFirstAid} className="flex items-center gap-2 text-[11px] font-bold hover:text-blue-500 transition-colors"><ShieldCheck size={16}/> First Aid</button>
           <button className="flex items-center gap-2 text-[11px] font-bold opacity-40 cursor-not-allowed"><PieChart size={16}/> Partition</button>
           <button className="flex items-center gap-2 text-[11px] font-bold opacity-40 cursor-not-allowed"><Info size={16}/> Info</button>
        </div>

        <div className="flex-1 p-10 overflow-y-auto custom-scrollbar">
           <div className="max-w-2xl mx-auto space-y-10 animate-fade-in">
              <div className="flex items-center gap-8">
                 <div className="w-32 h-32 rounded-[2rem] bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center shadow-2xl relative overflow-hidden group">
                    <HardDrive size={64} className="text-white drop-shadow-lg" />
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                 </div>
                 <div>
                    <h1 className="text-4xl font-black tracking-tighter">WebOS SSD</h1>
                    <p className="text-[11px] font-bold opacity-40 uppercase tracking-[0.2em] mt-2">128.00 GB • APFS Physical Store</p>
                 </div>
              </div>

              <div className="space-y-4">
                 <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                    <span>Storage Map</span>
                    <span className="opacity-40">64.5 GB Used</span>
                 </div>
                 <div className="h-10 w-full bg-black/5 rounded-2xl overflow-hidden flex shadow-inner border border-black/5">
                    <div className="h-full bg-blue-500 w-[40%] transition-all duration-1000" title="System (42GB)" />
                    <div className="h-full bg-purple-500 w-[15%] transition-all duration-1000" title="Apps (12GB)" />
                    <div className="h-full bg-green-500 w-[5%] transition-all duration-1000" title="Other (4GB)" />
                 </div>
                 <div className="flex gap-6 pt-2">
                    <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-blue-500" /><span className="text-[10px] font-bold opacity-60 uppercase">System</span></div>
                    <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-purple-500" /><span className="text-[10px] font-bold opacity-60 uppercase">Apps</span></div>
                    <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-green-500" /><span className="text-[10px] font-bold opacity-60 uppercase">Free</span></div>
                 </div>
              </div>

              <div className={`p-6 rounded-[2rem] border ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-black/5 shadow-xl shadow-black/5'}`}>
                 <h3 className="text-sm font-black uppercase tracking-widest mb-4">Volume Statistics</h3>
                 <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                    <div className="flex justify-between border-b pb-2"><span className="text-[11px] opacity-40 font-bold uppercase tracking-widest">Format</span><span className="text-[11px] font-black">APFS (Encrypted)</span></div>
                    <div className="flex justify-between border-b pb-2"><span className="text-[11px] opacity-40 font-bold uppercase tracking-widest">Owners</span><span className="text-[11px] font-black">Enabled</span></div>
                    <div className="flex justify-between border-b pb-2"><span className="text-[11px] opacity-40 font-bold uppercase tracking-widest">Connection</span><span className="text-[11px] font-black">Virtual PCI-E</span></div>
                    <div className="flex justify-between border-b pb-2"><span className="text-[11px] opacity-40 font-bold uppercase tracking-widest">Status</span><span className="text-[11px] font-black text-green-500">Verified</span></div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {isRunningFirstAid && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fade-in">
           <div className={`w-full max-w-md rounded-[2.5rem] shadow-2xl border overflow-hidden p-10 text-center ${theme === 'dark' ? 'glass-dark border-white/10' : 'glass border-black/10'}`}>
              <RefreshCw size={48} className="text-blue-500 mx-auto mb-6 animate-spin" />
              <h2 className="text-2xl font-black mb-2">Running First Aid</h2>
              <p className="text-sm opacity-40 mb-8 font-medium">Verifying file system hierarchy and permissions...</p>
              <div className="h-2 w-full bg-black/5 rounded-full overflow-hidden mb-2">
                 <div className="h-full bg-blue-500 transition-all duration-300" style={{ width: `${progress}%` }} />
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest opacity-20">{progress}% Complete</p>
           </div>
        </div>
      )}
    </div>
  );
};

export default DiskUtility;