
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  ChevronLeft, ChevronRight, Share, Plus, Layout, 
  Sidebar as SidebarIcon, Globe, Search, PlusCircle, X, ExternalLink,
  Edit2, Clock, Bookmark, Grid, Folder, ChevronDown, MoreHorizontal,
  Trash2, Star, Shield, Lock, Type, RefreshCw, AlertCircle
} from 'lucide-react';
import { Notification } from '../types';

interface Tab {
  id: string;
  url: string;
  title: string;
  groupId?: string;
}

interface TabGroup {
  id: string;
  name: string;
  color: string;
}

interface HistoryItem {
  url: string;
  title: string;
  timestamp: number;
}

const FAVORITES = [
  { name: 'WebOS Hub', icon: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/144.png', url: '' },
  { name: 'Apple', icon: 'https://www.apple.com/favicon.ico', url: 'https://apple.com' },
  { name: 'iCloud', icon: 'https://www.icloud.com/favicon.ico', url: 'https://icloud.com' },
  { name: 'Google', icon: 'https://www.google.com/favicon.ico', url: 'https://google.com' },
  { name: 'YouTube', icon: 'https://www.youtube.com/favicon.ico', url: 'https://youtube.com' },
  { name: 'GitHub', icon: 'https://github.com/favicon.ico', url: 'https://github.com' },
  { name: 'Twitter', icon: 'https://twitter.com/favicon.ico', url: 'https://twitter.com' },
  { name: 'Reddit', icon: 'https://www.reddit.com/favicon.ico', url: 'https://reddit.com' }
];

const Safari: React.FC<{ theme: 'light' | 'dark', notify?: (n: Omit<Notification, 'id' | 'timestamp'>) => void }> = ({ theme, notify }) => {
  const [tabs, setTabs] = useState<Tab[]>([]);
  const [activeTabId, setActiveTabId] = useState<string>('');
  const [groups, setGroups] = useState<TabGroup[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isTabOverview, setIsTabOverview] = useState(false);
  const [sidebarTab, setSidebarTab] = useState<'groups' | 'history'>('groups');
  
  const [urlInput, setUrlInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const loadingRef = useRef(false);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const watchdogTimer = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  // Responsive logic based on actual container width
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const isNarrow = useMemo(() => containerWidth < 500, [containerWidth]);
  const isMedium = useMemo(() => containerWidth >= 500 && containerWidth < 800, [containerWidth]);

  useEffect(() => {
    const savedTabs = localStorage.getItem('safari_tabs_v4');
    const savedHistory = localStorage.getItem('safari_history_v4');
    const savedGroups = localStorage.getItem('safari_groups_v4');

    if (savedTabs) {
      const parsed = JSON.parse(savedTabs);
      setTabs(parsed);
      if (parsed.length > 0) {
        setActiveTabId(parsed[0].id);
        setUrlInput(parsed[0].url);
      }
    } else {
      const initialTab = { id: 'default', url: '', title: 'Start Page' };
      setTabs([initialTab]);
      setActiveTabId('default');
    }

    if (savedHistory) setHistory(JSON.parse(savedHistory));
    if (savedGroups) setGroups(JSON.parse(savedGroups));
  }, []);

  useEffect(() => {
    localStorage.setItem('safari_tabs_v4', JSON.stringify(tabs));
    localStorage.setItem('safari_history_v4', JSON.stringify(history));
    localStorage.setItem('safari_groups_v4', JSON.stringify(groups));
  }, [tabs, history, groups]);

  const activeTab = useMemo(() => tabs.find(t => t.id === activeTabId), [tabs, activeTabId]);

  const addNewTab = (url: string = '', title: string = 'Start Page') => {
    const newId = Math.random().toString(36).substr(2, 9);
    setTabs([...tabs, { id: newId, url, title }]);
    setActiveTabId(newId);
    setIsTabOverview(false);
    setUrlInput(url);
    setIsBlocked(false);
  };

  const closeTab = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const newTabs = tabs.filter(t => t.id !== id);
    if (newTabs.length === 0) {
      addNewTab();
      return;
    }
    if (activeTabId === id) {
      const nextTab = newTabs[newTabs.length - 1];
      setActiveTabId(nextTab.id);
      setUrlInput(nextTab.url);
    }
    setTabs(newTabs);
  };

  const handleNavigate = (e: React.FormEvent) => {
    e.preventDefault();
    let targetUrl = urlInput;
    if (!targetUrl) return;
    
    if (!targetUrl.startsWith('http')) {
      if (targetUrl.includes('.') && !targetUrl.includes(' ')) {
        targetUrl = `https://${targetUrl}`;
      } else {
        targetUrl = `https://www.google.com/search?q=${encodeURIComponent(targetUrl)}&igu=1`;
      }
    }

    setLoading(true);
    setIsBlocked(false);
    loadingRef.current = true;
    
    const domain = targetUrl.split('//')[1]?.split('/')[0] || targetUrl;
    setTabs(prev => prev.map(t => t.id === activeTabId ? { ...t, url: targetUrl, title: domain } : t));
    setHistory([{ url: targetUrl, title: targetUrl, timestamp: Date.now() }, ...history.slice(0, 49)]);
    setSuggestionsOpen(false);

    if (watchdogTimer.current) window.clearTimeout(watchdogTimer.current);
    watchdogTimer.current = window.setTimeout(() => {
      if (loadingRef.current) {
        setIsBlocked(true);
        setLoading(false);
        if (notify) {
            notify({
                appId: 'safari',
                appName: 'Safari',
                title: 'Connection Refused',
                message: `${domain} is refusing to connect internally. Click to open it in a new browser tab.`,
                type: 'warning',
                actionUrl: targetUrl
            });
        }
      }
    }, 5000);
  };

  const openInRealBrowser = () => {
    if (activeTab?.url) window.open(activeTab.url, '_blank');
  };

  return (
    <div ref={containerRef} className={`h-full flex flex-col overflow-hidden relative font-sans-mac ${theme === 'dark' ? 'bg-[#0a0a0a] text-white' : 'bg-[#f5f5f7] text-black'}`}>
      
      {/* Integrated Unified Toolbar - Responsive */}
      <header className={`h-16 flex items-center px-2 sm:px-4 z-[100] border-b backdrop-blur-3xl shrink-0 transition-all ${theme === 'dark' ? 'bg-black/40 border-white/10' : 'bg-white/70 border-black/10'}`}>
        <div className="flex items-center gap-1 sm:gap-2">
          {!isNarrow && (
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className={`p-2 rounded-xl transition-all ${isSidebarOpen ? 'bg-blue-600/10 text-blue-500' : 'hover:bg-black/5 opacity-60'}`}
            >
              <SidebarIcon size={18} />
            </button>
          )}
          <div className="flex items-center gap-0.5 sm:gap-1">
            <button className="p-1.5 rounded-lg hover:bg-black/5 opacity-40"><ChevronLeft size={18} /></button>
            <button className="p-1.5 rounded-lg hover:bg-black/5 opacity-40 group-narrow:hidden"><ChevronRight size={18} /></button>
          </div>
        </div>

        {/* Address Bar - Adaptive Width */}
        <div className="flex-1 flex justify-center px-2 sm:px-6 overflow-hidden">
          <form onSubmit={handleNavigate} className="relative group w-full max-w-2xl">
            <div className={`flex items-center h-10 rounded-[1.2rem] border transition-all shadow-sm ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-black/5 focus-within:shadow-xl'}`}>
              <div className="pl-3 hidden sm:flex items-center gap-2 opacity-40 group-focus-within:text-blue-500 group-focus-within:opacity-100">
                <Shield size={14} />
              </div>
              
              <div className="flex-1 flex items-center gap-2 px-3 overflow-hidden relative h-full">
                <input 
                  ref={inputRef}
                  type="text" 
                  placeholder={isNarrow ? "Search" : "Search or enter website"}
                  className="bg-transparent border-none outline-none w-full text-[13px] font-medium placeholder:opacity-40"
                  value={urlInput}
                  onChange={(e) => {
                    setUrlInput(e.target.value);
                    setSuggestionsOpen(e.target.value.length > 0);
                  }}
                  onFocus={() => { if(urlInput.length > 0) setSuggestionsOpen(true); }}
                />
                {loading && <div className="absolute top-0 left-0 bottom-0 bg-blue-600/10 animate-pulse w-full pointer-events-none" />}
              </div>

              <div className="flex items-center gap-2 pr-3 opacity-40 shrink-0">
                {urlInput && !isNarrow && <RefreshCw size={14} className={loading ? 'animate-spin' : ''} onClick={handleNavigate} />}
                {!isNarrow && <Type size={14} />}
              </div>

              {loading && (
                <div className="absolute top-0 left-4 right-4 h-[2px] bg-blue-600 animate-[safari-loader_2s_ease-in-out_infinite] rounded-full" />
              )}
            </div>
            
            {suggestionsOpen && (
              <div className={`absolute top-12 left-0 right-0 rounded-2xl border shadow-2xl p-2 z-[110] backdrop-blur-[80px] animate-fade-in ${theme === 'dark' ? 'glass-dark border-white/10' : 'glass border-black/10'}`}>
                 <div className="p-3 hover:bg-blue-600 hover:text-white rounded-xl flex items-center gap-3 transition-colors cursor-pointer group" onClick={handleNavigate}>
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center group-hover:bg-white group-hover:text-blue-600"><Search size={14} /></div>
                    <div className="overflow-hidden">
                      <p className="text-[13px] font-bold">Search Google</p>
                      <p className="text-[10px] opacity-60 truncate">"{urlInput}"</p>
                    </div>
                 </div>
              </div>
            )}
          </form>
        </div>

        <div className="flex items-center gap-1 justify-end">
          <button className="p-2 rounded-lg hover:bg-black/5 opacity-60 hidden sm:block"><Share size={18} /></button>
          <button onClick={() => addNewTab()} className="p-2 rounded-lg hover:bg-black/5 opacity-60"><Plus size={20} /></button>
          <button 
            onClick={() => setIsTabOverview(!isTabOverview)}
            className={`p-2 rounded-lg transition-all ${isTabOverview ? 'bg-blue-600/10 text-blue-500' : 'hover:bg-black/5 opacity-60'}`}
          >
            <Grid size={18} />
          </button>
        </div>
      </header>

      <div className="flex-1 flex flex-row overflow-hidden relative">
        
        {/* Sidebar - Adaptive behavior */}
        {isSidebarOpen && !isTabOverview && !isNarrow && (
          <aside className={`w-64 border-r flex flex-col shrink-0 animate-fade-in ${theme === 'dark' ? 'bg-black/10 border-white/5' : 'bg-black/5 border-black/5'}`}>
            <div className="p-4 flex gap-2">
               <button onClick={() => setSidebarTab('groups')} className={`flex-1 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all ${sidebarTab === 'groups' ? 'bg-white shadow-sm text-black' : 'opacity-40'}`}>Tabs</button>
               <button onClick={() => setSidebarTab('history')} className={`flex-1 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all ${sidebarTab === 'history' ? 'bg-white shadow-sm text-black' : 'opacity-40'}`}>History</button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-3">
               {sidebarTab === 'groups' ? (
                 <div className="space-y-6">
                    <section>
                       <h3 className="px-3 mb-2 text-[10px] font-black uppercase tracking-widest opacity-30">Favorites</h3>
                       <div className="space-y-0.5">
                          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-blue-600/10 text-blue-500 text-[13px] font-bold">
                             <Star size={14} className="fill-current" /> Favorites
                          </button>
                          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-black/5 text-[13px] font-medium opacity-60">
                             <Clock size={14} /> Reading List
                          </button>
                       </div>
                    </section>
                    <section>
                       <div className="flex items-center justify-between px-3 mb-2">
                          <h3 className="text-[10px] font-black uppercase tracking-widest opacity-30">Groups</h3>
                          <Plus size={14} className="opacity-30 cursor-pointer hover:opacity-100" />
                       </div>
                       <p className="px-3 py-2 text-[11px] opacity-30 italic">No groups created</p>
                    </section>
                 </div>
               ) : (
                 <div className="space-y-1">
                    {history.map((h, i) => (
                      <div key={i} onClick={() => { setUrlInput(h.url); handleNavigate({ preventDefault: () => {} } as any); }} className="px-3 py-2 rounded-xl hover:bg-black/5 cursor-pointer overflow-hidden group">
                         <p className="text-[12px] font-bold truncate group-hover:text-blue-500">{h.title}</p>
                         <p className="text-[10px] opacity-40 truncate">{h.url}</p>
                      </div>
                    ))}
                 </div>
               )}
            </div>
          </aside>
        )}

        <div className="flex-1 flex flex-col relative overflow-hidden">
          
          {/* Active Tab Stripe - Fluid scrolling */}
          {!isTabOverview && tabs.length > 1 && (
            <div className={`h-11 flex items-center gap-1 px-3 border-b overflow-x-auto no-scrollbar shrink-0 ${theme === 'dark' ? 'bg-black/20 border-white/5' : 'bg-white/40 border-black/5'}`}>
               {tabs.map(t => (
                 <button 
                  key={t.id}
                  onClick={() => { setActiveTabId(t.id); setUrlInput(t.url); setIsBlocked(false); }}
                  className={`group flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-xl text-[11px] font-bold transition-all min-w-[100px] sm:min-w-[140px] max-w-[220px] shrink-0 ${activeTabId === t.id ? 'bg-white shadow-sm text-black ring-1 ring-black/5' : 'opacity-40 hover:opacity-80'}`}
                 >
                    <Globe size={12} className="text-blue-500 shrink-0" />
                    <span className="truncate flex-1 text-left">{t.title}</span>
                    <X size={12} className="opacity-0 group-hover:opacity-100 hover:bg-black/10 rounded-full p-0.5" onClick={(e) => closeTab(t.id, e)} />
                 </button>
               ))}
               <button onClick={() => addNewTab()} className="p-1.5 rounded-lg opacity-40 hover:opacity-100 hover:bg-black/5 transition-all ml-1 shrink-0">
                  <Plus size={16} />
               </button>
            </div>
          )}

          <div className="flex-1 relative overflow-hidden">
            {isTabOverview ? (
              <div className="absolute inset-0 z-[120] overflow-y-auto custom-scrollbar p-6 sm:p-12 backdrop-blur-3xl animate-fade-in bg-inherit">
                 <div className="max-w-6xl mx-auto">
                    <div className="flex items-center justify-between mb-8 sm:mb-12">
                       <h2 className="text-3xl sm:text-5xl font-black tracking-tighter">Tabs</h2>
                       <button onClick={() => addNewTab()} className="p-2 sm:p-3 rounded-full bg-blue-600 text-white shadow-xl hover:scale-110 active:scale-95 transition-all"><Plus size={24}/></button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 sm:gap-8">
                       {tabs.map(t => (
                         <div 
                          key={t.id} 
                          onClick={() => { setActiveTabId(t.id); setUrlInput(t.url); setIsTabOverview(false); }}
                          className={`group relative aspect-[4/5] rounded-[2rem] sm:rounded-[2.5rem] border shadow-xl transition-all cursor-pointer hover:scale-105 active:scale-95 ${activeTabId === t.id ? 'ring-4 ring-blue-500' : 'border-white/10'} overflow-hidden bg-black/5`}
                         >
                            <div className="p-4 border-b border-black/5 flex items-center justify-between bg-white/20 backdrop-blur-md">
                               <span className="text-[11px] font-black truncate">{t.title}</span>
                               <button onClick={(e) => closeTab(t.id, e)} className="p-1 rounded-full hover:bg-red-500 text-white"><X size={12}/></button>
                            </div>
                            {/* Empty preview placeholder */}
                            <div className="flex-1 flex items-center justify-center opacity-10">
                               <Globe size={48} />
                            </div>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>
            ) : activeTab?.url ? (
              <div className="w-full h-full animate-fade-in bg-white relative">
                {isBlocked && (
                  <div className="absolute inset-0 z-50 flex flex-col items-center justify-center p-6 sm:p-12 text-center bg-[#f5f5f7] text-black">
                     <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-[1.5rem] sm:rounded-[2rem] bg-white shadow-xl flex items-center justify-center mb-6 sm:mb-8 border border-black/5">
                        <AlertCircle size={isNarrow ? 32 : 48} className="text-orange-500" />
                     </div>
                     <h2 className="text-2xl sm:text-3xl font-black tracking-tighter mb-4">Security Guard</h2>
                     <p className="max-w-md opacity-60 text-sm sm:text-[15px] leading-relaxed mb-8 sm:mb-10">
                        {activeTab.title} is preventing itself from being viewed inside the WebOS Desktop for security reasons.
                     </p>
                     <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
                        <button onClick={openInRealBrowser} className="px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 text-white rounded-2xl font-black text-[11px] sm:text-[12px] uppercase tracking-widest shadow-xl shadow-blue-500/30 hover:brightness-110 transition-all">Open in New Tab</button>
                        <button onClick={() => setIsBlocked(false)} className="px-6 sm:px-8 py-3 sm:py-4 bg-black/5 rounded-2xl font-black text-[11px] sm:text-[12px] uppercase tracking-widest hover:bg-black/10 transition-all">Try Anyway</button>
                     </div>
                  </div>
                )}
                <iframe 
                  src={activeTab.url} 
                  className="w-full h-full border-none" 
                  title="Safari Browser"
                  onLoad={() => {
                    loadingRef.current = false;
                    setLoading(false);
                    if (watchdogTimer.current) window.clearTimeout(watchdogTimer.current);
                  }}
                  sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
                />
              </div>
            ) : (
              /* Start Page - Fully Responsive Fluid Layout */
              <div className="h-full overflow-y-auto custom-scrollbar px-4 sm:px-8 py-10 sm:py-16 animate-fade-in">
                <div className="max-w-5xl mx-auto w-full">
                  <div className="flex items-center gap-4 mb-8 sm:mb-12">
                     <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[1.2rem] sm:rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg"><Star size={isNarrow ? 20 : 24} fill="currentColor"/></div>
                     <h2 className="text-2xl sm:text-3xl font-black tracking-tighter">Favorites</h2>
                  </div>

                  {/* Fluid Favorites Grid */}
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(80px,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(100px,1fr))] gap-4 sm:gap-8 mb-16 sm:mb-24">
                    {FAVORITES.map(fav => (
                      <button 
                        key={fav.name}
                        onClick={() => { setUrlInput(fav.url); handleNavigate({ preventDefault: () => {} } as any); }}
                        className="flex flex-col items-center gap-2 sm:gap-3 group transition-transform hover:scale-105 active:scale-95"
                      >
                        <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-[1.4rem] sm:rounded-[1.8rem] flex items-center justify-center shadow-lg sm:shadow-2xl border transition-all ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-black/5'}`}>
                          <img src={fav.icon} className="w-8 h-8 sm:w-10 sm:h-10 object-contain drop-shadow-md" alt="" />
                        </div>
                        <span className="text-[10px] sm:text-[12px] font-black opacity-40 group-hover:opacity-100 transition-opacity truncate w-full text-center px-1">{fav.name}</span>
                      </button>
                    ))}
                  </div>

                  {/* Adaptive Information Sections */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
                     <div className={`p-6 sm:p-8 rounded-[2rem] sm:rounded-[3rem] border transition-all ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white shadow-xl border-black/5'}`}>
                        <div className="flex items-center gap-3 mb-4 sm:mb-6">
                           <Shield size={18} className="text-blue-500" />
                           <h3 className="text-lg sm:text-xl font-black tracking-tight">Privacy Report</h3>
                        </div>
                        <p className="text-xs sm:text-sm opacity-60 leading-relaxed font-medium">In the last seven days, Safari has prevented 142 trackers from profiling you.</p>
                     </div>
                     <div className={`p-6 sm:p-8 rounded-[2rem] sm:rounded-[3rem] border transition-all ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white shadow-xl border-black/5'}`}>
                        <div className="flex items-center gap-3 mb-4 sm:mb-6">
                           <Globe size={18} className="text-purple-500" />
                           <h3 className="text-lg sm:text-xl font-black tracking-tight">Siri Suggestions</h3>
                        </div>
                        <p className="text-xs sm:text-sm opacity-60 leading-relaxed font-medium">Based on your activity, Siri suggests checking the latest WebOS kernel updates.</p>
                     </div>
                  </div>

                  {/* Footer Decoration */}
                  <div className="mt-16 sm:mt-24 text-center opacity-20 pb-16 sm:pb-20">
                     <Globe size={isNarrow ? 48 : 64} strokeWidth={1} className="mx-auto mb-4 sm:mb-6" />
                     <p className="text-[9px] sm:text-[11px] font-black uppercase tracking-[0.4em]">WebOS Safari Desktop • Catalyst v4.5</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes safari-loader {
          0% { width: 0%; left: 0%; opacity: 1; }
          50% { width: 100%; left: 0%; opacity: 1; }
          100% { width: 0%; left: 100%; opacity: 0; }
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default Safari;
