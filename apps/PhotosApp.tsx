
import React, { useState } from 'react';
// Added X to imports to fix "Cannot find name 'X'" error
import { Image as ImageIcon, Heart, Calendar, Clock, MapPin, Share, Search, Sidebar, Plus, Maximize2, Trash2, X } from 'lucide-react';

const PhotosApp: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const photos = [
    'https://picsum.photos/800/1200?1', 'https://picsum.photos/1200/800?2', 'https://picsum.photos/1000/1000?3',
    'https://picsum.photos/900/1400?4', 'https://picsum.photos/1200/1200?5', 'https://picsum.photos/1400/900?6',
    'https://picsum.photos/1000/1200?7', 'https://picsum.photos/1200/1000?8', 'https://picsum.photos/800/800?9',
    'https://picsum.photos/1300/1300?10', 'https://picsum.photos/1200/1100?11', 'https://picsum.photos/1100/1200?12'
  ];

  return (
    <div className={`h-full flex overflow-hidden ${theme === 'dark' ? 'bg-[#0a0a0a] text-white' : 'bg-white text-black'}`}>
      <aside className={`w-56 border-r flex flex-col p-4 space-y-8 shrink-0 ${theme === 'dark' ? 'bg-black/20 border-white/5' : 'bg-[#f6f6f6] border-black/5'}`}>
         <div className="flex items-center justify-between px-2">
            <button className="opacity-40 hover:opacity-100"><Sidebar size={18}/></button>
            <button className="text-blue-500 opacity-40 hover:opacity-100"><Plus size={18}/></button>
         </div>
         <div className="space-y-1">
            {[{label: 'Library', icon: ImageIcon, active: true}, {label: 'Favorites', icon: Heart}, {label: 'Recent', icon: Clock}, {label: 'Places', icon: MapPin}].map(item => (
              <button key={item.label} className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[12px] font-bold transition-all ${item.active ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20' : 'opacity-60 hover:opacity-100 hover:bg-black/5'}`}>
                 <item.icon size={16} />
                 {item.label}
              </button>
            ))}
         </div>
      </aside>

      <main className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-10 relative">
         <header className="flex items-center justify-between sticky top-0 bg-inherit pb-4 z-10">
            <h1 className="text-3xl font-black tracking-tighter">Library</h1>
            <div className={`flex items-center gap-3 px-4 py-1.5 rounded-xl border w-64 ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`}>
               <Search size={14} className="opacity-40" />
               <input type="text" placeholder="Search Photos" className="bg-transparent outline-none text-[12px] w-full" />
            </div>
         </header>

         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {photos.map((p, idx) => (
              <div key={idx} onClick={() => setSelectedPhoto(p)} className="aspect-square rounded-[2rem] overflow-hidden shadow-lg border border-black/5 cursor-pointer group hover:scale-[1.02] active:scale-95 transition-all">
                 <img src={p} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="" loading="lazy" />
              </div>
            ))}
         </div>

         {selectedPhoto && (
           <div className="fixed inset-0 z-[100] flex flex-col animate-fade-in bg-black/90 backdrop-blur-3xl p-10">
              <div className="flex justify-between items-center mb-6">
                 <div className="flex gap-4">
                    <button className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"><Heart size={20}/></button>
                    <button className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"><Share size={20}/></button>
                 </div>
                 <button onClick={() => setSelectedPhoto(null)} className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"><X size={20}/></button>
              </div>
              <div className="flex-1 relative flex items-center justify-center overflow-hidden">
                 <img src={selectedPhoto} className="max-w-full max-h-full rounded-[3rem] shadow-[0_50px_100px_rgba(0,0,0,0.8)] object-contain" alt="" />
              </div>
              <div className="h-20 flex items-center justify-center gap-10 mt-6 text-white/40">
                 <button className="hover:text-white transition-all"><Maximize2 size={20}/></button>
                 <button className="hover:text-red-500 transition-all"><Trash2 size={20}/></button>
              </div>
           </div>
         )}
      </main>
    </div>
  );
};

export default PhotosApp;
