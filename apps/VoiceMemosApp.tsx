
import React, { useState, useEffect } from 'react';
import { Mic, Play, Square, Share, Trash2, MoreHorizontal, Search, Clock } from 'lucide-react';

const VoiceMemosApp: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [memos, setMemos] = useState<{id: string, name: string, date: string, length: string}[]>([]);

  const startRec = () => {
    setIsRecording(true);
    setTimeout(() => {
       setIsRecording(false);
       setMemos([{id: Math.random().toString(), name: `Recording ${memos.length + 1}`, date: 'Today', length: '0:12'}, ...memos]);
    }, 3000);
  };

  return (
    <div className={`h-full flex overflow-hidden ${theme === 'dark' ? 'bg-[#1e1e1e] text-white' : 'bg-white text-black'}`}>
       <div className={`w-72 border-r flex flex-col shrink-0 ${theme === 'dark' ? 'bg-black/10 border-white/5' : 'bg-[#f6f6f6] border-black/5'}`}>
          <div className="p-6">
             <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-black tracking-tighter">Voice Memos</h1>
             </div>
             <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`}>
                <Search size={14} className="opacity-40" />
                <input type="text" placeholder="Search Memos" className="bg-transparent outline-none text-[12px] w-full" />
             </div>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
             {memos.map(m => (
               <div key={m.id} className="p-4 rounded-2xl hover:bg-black/5 group cursor-pointer transition-all border-b border-black/5 last:border-0">
                  <div className="flex justify-between items-start mb-1">
                     <h4 className="text-[13px] font-bold">{m.name}</h4>
                     <span className="text-[10px] opacity-40 font-black">{m.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                     <p className="text-[10px] opacity-40 font-bold uppercase tracking-widest">{m.date}</p>
                     <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all">
                        <Play size={12} className="text-blue-500" />
                        <Trash2 size={12} className="text-red-500" onClick={() => setMemos(memos.filter(x => x.id !== m.id))} />
                     </div>
                  </div>
               </div>
             ))}
             {memos.length === 0 && (
               <div className="h-full flex flex-col items-center justify-center opacity-10 p-10 text-center">
                  <Mic size={40} strokeWidth={1} />
                  <p className="text-[10px] font-black uppercase tracking-widest mt-4">Empty Studio</p>
               </div>
             )}
          </div>
       </div>

       <div className="flex-1 flex flex-col items-center justify-center p-10 relative">
          <div className={`w-full max-w-2xl aspect-[3/1] rounded-[3rem] border flex items-center justify-center overflow-hidden shadow-2xl relative ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-black/5'}`}>
             {isRecording ? (
               <div className="flex items-center gap-1">
                  {[...Array(20)].map((_, i) => (
                    <div key={i} className="w-1 bg-red-500 rounded-full animate-bounce" style={{ height: `${Math.random()*40 + 20}px`, animationDelay: `${i*0.05}s` }} />
                  ))}
               </div>
             ) : (
               <div className="h-[1px] w-full bg-current opacity-10" />
             )}
             <div className="absolute top-6 left-6 flex items-center gap-2 opacity-30 text-[10px] font-black uppercase tracking-widest">
                <Clock size={12}/> {isRecording ? '0:03' : '0:00'}
             </div>
          </div>

          <div className="mt-12 flex items-center gap-10">
             <button className="p-4 rounded-full glass-dark opacity-40 hover:opacity-100 transition-all"><Share size={24}/></button>
             <button onClick={isRecording ? () => setIsRecording(false) : startRec} className={`w-24 h-24 rounded-full border-8 transition-all active:scale-90 shadow-2xl flex items-center justify-center ${isRecording ? 'border-white/10 bg-red-600 shadow-red-500/40' : 'border-current opacity-10 hover:opacity-100 bg-red-500'}`}>
                {isRecording ? <Square size={32} fill="white" className="text-white" /> : <div className="w-8 h-8 rounded-full bg-red-600" />}
             </button>
             <button className="p-4 rounded-full glass-dark opacity-40 hover:opacity-100 transition-all"><MoreHorizontal size={24}/></button>
          </div>
       </div>
    </div>
  );
};

export default VoiceMemosApp;
