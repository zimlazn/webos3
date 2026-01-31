import React, { useState } from 'react';
import { Type, Search, Grid, List, Minus, Plus } from 'lucide-react';

const FontBook: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const [fontSize, setFontSize] = useState(32);
  const [previewText, setPreviewText] = useState('The quick brown fox jumps over the lazy dog.');
  const [selectedFont, setSelectedFont] = useState('Inter');

  const fonts = [
    { name: 'Inter', class: 'font-sans-mac' },
    { name: 'Newsreader', class: 'font-serif-mac' },
    { name: 'JetBrains Mono', class: 'font-mono-mac' },
    { name: 'Quicksand', class: 'font-rounded-mac' },
    { name: 'SF Pro Stencil', class: 'font-stencil-mac' },
    { name: 'System UI', class: 'font-sans' }
  ];

  return (
    <div className={`h-full flex overflow-hidden ${theme === 'dark' ? 'bg-[#1e1e1e] text-white' : 'bg-white text-black'}`}>
      <div className={`w-56 border-r flex flex-col shrink-0 ${theme === 'dark' ? 'bg-black/10 border-white/5' : 'bg-black/5 border-black/5'}`}>
         <div className="p-4 border-b">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-black/5'}`}>
               <Search size={14} className="opacity-30" />
               <input type="text" placeholder="Search Fonts" className="bg-transparent outline-none text-[11px] w-full" />
            </div>
         </div>
         <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
            {fonts.map(f => (
               <button 
                key={f.name} 
                onClick={() => setSelectedFont(f.name)}
                className={`w-full text-left px-3 py-2 rounded-lg text-[13px] font-medium transition-all ${selectedFont === f.name ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-black/5'}`}
               >
                  {f.name}
               </button>
            ))}
         </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
         <div className={`h-12 border-b flex items-center justify-between px-6 shrink-0 ${theme === 'dark' ? 'bg-black/10 border-white/5' : 'bg-white border-black/5'}`}>
            <div className="flex items-center gap-4">
               <button className="p-2 rounded-lg hover:bg-black/5 opacity-60"><Grid size={16}/></button>
               <button className="p-2 rounded-lg hover:bg-black/5 opacity-60"><List size={16}/></button>
            </div>
            <div className="flex items-center gap-4">
               <button onClick={() => setFontSize(Math.max(12, fontSize - 4))} className="p-2 rounded-lg hover:bg-black/5 opacity-60"><Minus size={16}/></button>
               <span className="text-[11px] font-black w-8 text-center">{fontSize}</span>
               <button onClick={() => setFontSize(Math.min(120, fontSize + 4))} className="p-2 rounded-lg hover:bg-black/5 opacity-60"><Plus size={16}/></button>
            </div>
         </div>
         
         <div className="flex-1 overflow-y-auto p-12 custom-scrollbar animate-fade-in" key={selectedFont}>
            <div className="max-w-4xl mx-auto w-full">
               <div className="mb-12">
                  <h1 className="text-4xl font-black tracking-tighter mb-2">{selectedFont}</h1>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">Family • System Registered</p>
               </div>
               
               <textarea 
                  className={`w-full bg-transparent border-none outline-none resize-none overflow-hidden leading-tight ${fonts.find(f => f.name === selectedFont)?.class}`}
                  style={{ fontSize: `${fontSize}px` }}
                  value={previewText}
                  onChange={e => setPreviewText(e.target.value)}
                  rows={8}
               />

               <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 opacity-40 border-t pt-10">
                  <div>
                     <h3 className="text-[10px] font-black uppercase tracking-widest mb-4">Sample Alphabets</h3>
                     <p className={`text-2xl break-all ${fonts.find(f => f.name === selectedFont)?.class}`}>ABCDEFGHIJKLM NOPQRSTUVWXYZ abcdefghijklm nopqrstuvwxyz 1234567890</p>
                  </div>
                  <div>
                     <h3 className="text-[10px] font-black uppercase tracking-widest mb-4">Metadata</h3>
                     <div className="space-y-2 text-[11px] font-bold">
                        <div className="flex justify-between border-b pb-1"><span>Format</span><span>OpenType / WOFF2</span></div>
                        <div className="flex justify-between border-b pb-1"><span>Version</span><span>2.031</span></div>
                        <div className="flex justify-between border-b pb-1"><span>Glyphs</span><span>1,452</span></div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default FontBook;