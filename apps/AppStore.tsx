
import React, { useState, useMemo } from 'react';
import { STORE_APPS, getAppIcon } from '../constants';
import { AppConfig } from '../types';
import { Search, CheckCircle, Trash2 } from 'lucide-react';

interface AppStoreProps {
  onInstall: (id: string) => void;
  onUninstall: (id: string) => void;
  installedIds: string[];
  theme: 'light' | 'dark';
}

const AppStore: React.FC<AppStoreProps> = ({ onInstall, onUninstall, installedIds, theme }) => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  
  const categories = useMemo(() => ['All', ...Array.from(new Set(STORE_APPS.map(app => app.category)))], []);

  const filteredApps = useMemo(() => {
    return STORE_APPS.filter(app => {
      const matchesSearch = app.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'All' || app.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className={`h-full flex flex-col ${theme === 'dark' ? 'bg-[#0a0a0a]/80 text-white' : 'bg-white/40 text-black backdrop-blur-3xl'}`}>
      <div className={`px-6 py-10 md:px-10 border-b ${theme === 'dark' ? 'border-white/5' : 'border-black/5'} bg-opacity-60 backdrop-blur-xl sticky top-0 z-10 overflow-hidden`}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-1">
                <h1 className="text-4xl md:text-5xl font-black tracking-tighter">Discovery</h1>
                <p className="text-[10px] md:text-[12px] font-black text-blue-500 uppercase tracking-[0.3em]">Universal Registry • Release Version</p>
            </div>
            
            <div className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl border backdrop-blur-md w-full md:w-72 transition-all focus-within:ring-2 focus-within:ring-blue-500/30 ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}>
                <Search size={16} className="opacity-40" />
                <input 
                    type="text" 
                    placeholder="Search the registry..."
                    className="bg-transparent outline-none text-sm font-semibold w-full placeholder:opacity-30"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 md:px-10 py-8 space-y-12 pb-32 custom-scrollbar">
        <div className="max-w-6xl mx-auto">
            <div className="flex gap-3 mb-10 overflow-x-auto pb-4 no-scrollbar">
                {categories.map(cat => (
                    <button 
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeCategory === cat ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/30' : 'bg-black/5 hover:bg-black/10 border border-black/5 opacity-60'}`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredApps.map(app => (
                <div key={app.id} className={`group p-4 rounded-[2rem] flex items-center gap-4 transition-all duration-300 border shadow-sm ${theme === 'dark' ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-white/40 border-black/5 hover:shadow-xl'}`}>
                  <div className={`w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center shadow-md transition-all group-hover:scale-105 ${theme === 'dark' ? 'bg-neutral-800' : 'bg-white/40'} p-2 overflow-hidden`}>
                    <img src={getAppIcon(app, theme)} className="w-full h-full object-contain" alt="" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                        <h3 className="font-bold text-[14px] tracking-tight truncate">{app.name}</h3>
                        {app.isSystem && <CheckCircle size={12} className="text-blue-500 fill-blue-500/20" />}
                    </div>
                    <p className="text-[9px] font-bold opacity-30 uppercase tracking-widest truncate">{app.category}</p>
                  </div>
                  {installedIds.includes(app.id) ? (
                    <button 
                      onClick={() => onUninstall(app.id)}
                      className="group/btn shrink-0 h-8 px-4 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all bg-green-500/10 text-green-500 hover:bg-red-500 hover:text-white flex items-center gap-1.5"
                    >
                      <span className="group-hover/btn:hidden">Installed</span>
                      <span className="hidden group-hover/btn:flex items-center gap-1"><Trash2 size={10} /> Remove</span>
                    </button>
                  ) : (
                    <button 
                      onClick={() => onInstall(app.id)}
                      className="shrink-0 h-8 px-4 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/20 active:scale-90"
                    >
                      Get
                    </button>
                  )}
                </div>
              ))}
            </div>
            
            {filteredApps.length === 0 && (
                <div className="text-center py-20">
                    <div className="text-6xl mb-6 opacity-10">🔍</div>
                    <p className="text-lg font-bold opacity-30">No matching applications in registry.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default AppStore;
