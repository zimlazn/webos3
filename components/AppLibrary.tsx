
import React, { useState, useEffect } from 'react';
import { AppConfig, SystemSettings } from '../types';
import { Search, LayoutGrid, MoreHorizontal, Pin, Trash2, X } from 'lucide-react';
import { getAppIcon } from '../constants';

interface AppLibraryProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunch: (app: AppConfig) => void;
  installedApps: AppConfig[];
  onUninstall: (id: string) => void;
  pinnedAppIds: string[];
  onTogglePin: (id: string) => void;
  theme: 'light' | 'dark';
  settings: SystemSettings;
}

const AppLibrary: React.FC<AppLibraryProps> = ({ 
  isOpen, onClose, onLaunch, installedApps, onUninstall, pinnedAppIds, onTogglePin, theme, settings 
}) => {
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');
  const [contextMenu, setContextMenu] = useState<{ x: number, y: number, appId: string } | null>(null);
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isActuallyClosing, setIsActuallyClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      setIsActuallyClosing(false);
    } else {
      setIsActuallyClosing(true);
      const timer = setTimeout(() => {
        setShouldRender(false);
        setIsActuallyClosing(false);
        setSearch('');
        setContextMenu(null);
      }, 400); 
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!shouldRender) return null;

  const categories = [
    'All', 'System', 'Utilities', 'Productivity', 'Communication', 'Browsers', 
    'AI Tools', 'Development', 'Design', 'Video & Music', 'Social', 
    'Finance', 'E-Commerce', 'Transport', 'Entertainment', 'Media'
  ];
  
  const filteredApps = installedApps.filter(app => 
    (app.category === activeTab || activeTab === 'All') &&
    app.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleContextMenu = (e: React.MouseEvent, appId: string) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY, appId });
  };

  const handleManualClose = () => {
    onClose();
  };

  return (
    <div className={`fixed inset-0 z-[5000] flex items-center justify-center ${isActuallyClosing ? 'pointer-events-none' : ''}`}>
      {/* Dynamic Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/20 backdrop-blur-[10px] cursor-default transition-opacity duration-500 ${isOpen && !isActuallyClosing ? 'opacity-100' : 'opacity-0'}`} 
        onClick={handleManualClose} 
      />
      
      <div 
        onClick={(e) => e.stopPropagation()}
        className={`
          w-[900px] h-[680px] rounded-[3.5rem] flex flex-col overflow-hidden relative border transition-all glass-grain
          ${theme === 'dark' ? 'glass-dark border-white/10 text-white' : 'glass border-white/40 text-gray-900'} 
          ${isActuallyClosing ? 'animate-launchpad-out' : 'animate-launchpad-in'}
        `}
      >
        <div className="px-12 pt-12 flex items-center justify-between z-[70]">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-3xl bg-blue-600 text-white shadow-2xl flex items-center justify-center border border-white/20"><LayoutGrid size={32} /></div>
            <div>
                <h2 className="text-4xl font-black tracking-tighter leading-none">Library</h2>
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] opacity-40 mt-2">Registry v4.0.1</p>
            </div>
          </div>
          <button onClick={handleManualClose} className={`p-4 rounded-full transition-all ${theme === 'dark' ? 'hover:bg-white/10 text-white/40' : 'hover:bg-black/5 text-black/40'}`}>
            <X size={24} />
          </button>
        </div>

        <div className="px-12 mt-8 z-[70]">
           <div className={`flex items-center gap-4 px-8 py-4 rounded-[1.8rem] border transition-all focus-within:ring-4 focus-within:ring-blue-500/20 ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}>
              <Search size={20} className="opacity-30" />
              <input 
                type="text" 
                placeholder="Search workspace..." 
                className="bg-transparent border-none outline-none w-full text-lg font-bold placeholder:opacity-20" 
                autoFocus 
                value={search} 
                onChange={e => setSearch(e.target.value)} 
              />
           </div>
        </div>

        <div className="px-12 mt-8 flex gap-3 overflow-x-auto pb-4 no-scrollbar z-[70]">
          {categories.map(cat => (
            <button 
              key={cat} 
              onClick={() => setActiveTab(cat)} 
              className={`px-6 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === cat ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/30' : `opacity-40 hover:opacity-100 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto px-12 pb-20 custom-scrollbar z-[70]" onClick={() => setContextMenu(null)}>
          <div className="grid grid-cols-5 gap-y-12 gap-x-10 mt-6">
            {filteredApps.map(app => (
              <div key={app.id} className="relative group flex flex-col items-center gap-3">
                <button 
                  onClick={() => onLaunch(app)} 
                  onContextMenu={(e) => handleContextMenu(e, app.id)} 
                  className="w-20 h-20 flex items-center justify-center transition-all hover:scale-110 active:scale-90 group-hover:drop-shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
                >
                    <img src={getAppIcon(app, theme)} className="w-full h-full object-contain" alt="" />
                </button>
                <span className="text-[12px] font-black text-center truncate w-full opacity-80">{app.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {contextMenu && (
          <div 
            className={`fixed z-[6000] w-56 rounded-[1.5rem] p-1.5 shadow-2xl border backdrop-blur-3xl animate-fade-in ${theme === 'dark' ? 'bg-black/60 border-white/10 text-white' : 'bg-white/70 border-black/10 text-black'}`} 
            style={{ left: contextMenu.x, top: contextMenu.y }}
          >
              <button 
                onClick={() => { onTogglePin(contextMenu.appId); setContextMenu(null); }} 
                className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-blue-600 hover:text-white rounded-xl text-[13px] font-bold transition-all"
              >
                  <Pin size={16} className={pinnedAppIds.includes(contextMenu.appId) ? 'fill-current' : ''} />
                  {pinnedAppIds.includes(contextMenu.appId) ? 'Unpin' : 'Pin to Dock'}
              </button>
              <div className={`h-[1px] my-1.5 ${theme === 'dark' ? 'bg-white/10' : 'bg-black/5'}`} />
              <button 
                onClick={() => { onUninstall(contextMenu.appId); setContextMenu(null); }} 
                className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-500 hover:text-white rounded-xl text-[13px] font-bold text-red-500 transition-all"
              >
                <Trash2 size={16} />Uninstall
              </button>
          </div>
      )}
    </div>
  );
};

export default AppLibrary;
