
import React from 'react';
import { Play, SkipBack, SkipForward, Repeat, Shuffle, Volume2, Image as ImageIcon, FileText } from 'lucide-react';

const MediaPlayer: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  return (
    <div className={`h-full p-10 flex flex-col items-center justify-center gap-10 transition-colors ${theme === 'dark' ? 'bg-gradient-to-b from-blue-900/30 to-black text-white' : 'bg-white/40 backdrop-blur-3xl text-black'}`}>
      <div className="relative group">
        <div className="w-56 h-56 bg-neutral-300 rounded-[2.5rem] overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-105 group-hover:rotate-1">
          <img src="https://picsum.photos/600/600?nature" alt="Cover" className="w-full h-full object-cover" />
        </div>
        <div className={`absolute -inset-4 blur-3xl rounded-full -z-10 group-hover:scale-110 transition-all duration-500 ${theme === 'dark' ? 'bg-blue-500/20' : 'bg-blue-400/30'}`} />
      </div>
      
      <div className="text-center space-y-1">
        <h2 className="text-3xl font-black tracking-tight leading-none">Landscape Preview</h2>
        <p className={`font-bold uppercase tracking-[0.3em] text-[10px] ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>Digital Asset • Preview Engine 3.0</p>
      </div>
      
      <div className="w-full max-w-sm space-y-6">
        <div className="flex items-center justify-center gap-6">
            <button className={`p-4 rounded-2xl flex flex-col items-center gap-2 transition-all hover:scale-105 ${theme === 'dark' ? 'bg-white/10' : 'bg-black/5'}`}>
                <ImageIcon size={24} className="opacity-60" />
                <span className="text-[9px] font-black uppercase tracking-widest opacity-40">Images</span>
            </button>
            <button className={`p-4 rounded-2xl flex flex-col items-center gap-2 transition-all hover:scale-105 ${theme === 'dark' ? 'bg-white/10' : 'bg-black/5'}`}>
                <FileText size={24} className="opacity-60" />
                <span className="text-[9px] font-black uppercase tracking-widest opacity-40">PDFs</span>
            </button>
            <button className={`p-4 rounded-2xl flex flex-col items-center gap-2 transition-all hover:scale-105 ${theme === 'dark' ? 'bg-white/10' : 'bg-black/5'}`}>
                <Play size={24} className="opacity-60" />
                <span className="text-[9px] font-black uppercase tracking-widest opacity-40">Video</span>
            </button>
        </div>

        <div className="flex items-center gap-4 opacity-50 pt-2">
          <Volume2 size={16} />
          <div className={`h-1.5 rounded-full flex-1 ${theme === 'dark' ? 'bg-white/10' : 'bg-black/10'}`}>
            <div className={`h-full rounded-full w-3/4 ${theme === 'dark' ? 'bg-white/60' : 'bg-black/60'}`} />
          </div>
        </div>
      </div>
      
      <p className="text-[9px] font-black uppercase tracking-widest opacity-20 text-center max-w-xs leading-relaxed">
        WebOS Preview supports over 100+ document and media formats natively in the browser.
      </p>
    </div>
  );
};

export default MediaPlayer;
