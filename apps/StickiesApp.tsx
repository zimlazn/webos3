
import React, { useState, useEffect } from 'react';
import { Plus, X, Palette, Trash2 } from 'lucide-react';

interface Sticky {
  id: string;
  text: string;
  color: string;
  x: number;
  y: number;
}

const COLORS = [
  'bg-yellow-100 border-yellow-200',
  'bg-blue-100 border-blue-200',
  'bg-green-100 border-green-200',
  'bg-pink-100 border-pink-200',
  'bg-purple-100 border-purple-200',
];

const STORAGE_KEY = 'webos_stickies_v3';

const StickiesApp: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const [stickies, setStickies] = useState<Sticky[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setStickies(JSON.parse(saved));
    else {
      setStickies([{ id: 's1', text: 'Welcome to Stickies!\n\nClick + to add more.', color: COLORS[0], x: 40, y: 40 }]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stickies));
  }, [stickies]);

  const addSticky = () => {
    const newSticky: Sticky = {
      id: Math.random().toString(36).substr(2, 9),
      text: '',
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      x: 20 + Math.random() * 100,
      y: 20 + Math.random() * 100
    };
    setStickies([...stickies, newSticky]);
  };

  const removeSticky = (id: string) => {
    setStickies(stickies.filter(s => s.id !== id));
  };

  const updateText = (id: string, text: string) => {
    setStickies(stickies.map(s => s.id === id ? { ...s, text } : s));
  };

  const cycleColor = (id: string) => {
    setStickies(stickies.map(s => {
      if (s.id === id) {
        const currentIdx = COLORS.indexOf(s.color);
        const nextIdx = (currentIdx + 1) % COLORS.length;
        return { ...s, color: COLORS[nextIdx] };
      }
      return s;
    }));
  };

  return (
    <div className={`h-full relative overflow-hidden p-6 ${theme === 'dark' ? 'bg-[#0a0a0a]/40' : 'bg-gray-100/50'}`}>
       <div className="flex items-center justify-between mb-8 relative z-10">
          <h1 className={`text-2xl font-black tracking-tighter ${theme === 'dark' ? 'text-white' : 'text-black'}`}>Stickies</h1>
          <button onClick={addSticky} className="w-12 h-12 rounded-2xl bg-yellow-400 text-black flex items-center justify-center shadow-xl shadow-yellow-500/20 active:scale-90 transition-all hover:scale-105">
             <Plus size={24} strokeWidth={3}/>
          </button>
       </div>

       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto h-[calc(100%-80px)] custom-scrollbar pr-2 pb-10">
          {stickies.map(s => (
            <div key={s.id} className={`p-5 rounded-[2rem] border shadow-xl flex flex-col min-h-[220px] transition-all animate-fade-in group ${s.color}`}>
               <div className="flex justify-between items-center mb-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => cycleColor(s.id)} className="p-1.5 rounded-full hover:bg-black/5 transition-all"><Palette size={14} className="text-black/60" /></button>
                  <button onClick={() => removeSticky(s.id)} className="p-1.5 rounded-full hover:bg-red-500/10 hover:text-red-500 transition-all text-black/60"><X size={14}/></button>
               </div>
               <textarea 
                className="flex-1 bg-transparent border-none outline-none resize-none text-[15px] font-medium text-slate-900 leading-relaxed placeholder:text-slate-900/30"
                placeholder="Write something..."
                value={s.text}
                onChange={e => updateText(s.id, e.target.value)}
                autoFocus
               />
            </div>
          ))}
          {stickies.length === 0 && (
             <div className="col-span-full h-full flex flex-col items-center justify-center opacity-20 py-20">
                <Plus size={64} strokeWidth={1} />
                <p className="text-[11px] font-black uppercase tracking-widest mt-4">Empty Canvas</p>
             </div>
          )}
       </div>
    </div>
  );
};

export default StickiesApp;
