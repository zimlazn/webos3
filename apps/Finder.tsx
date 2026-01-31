
import React, { useState, useEffect, useMemo } from 'react';
import { UserProfile } from '../types';
import { 
  Folder, FileText, Image as ImageIcon, Star, Cloud, 
  ChevronLeft, ChevronRight, Search, LayoutGrid, List,
  Columns, Monitor, HardDrive, Download, LayoutTemplate,
  Circle, Globe, HardDriveDownload, Settings, Plus, Trash2, FilePlus, FolderPlus
} from 'lucide-react';

interface FSItem {
  id: string;
  name: string;
  type: 'folder' | 'file' | 'app';
  parentId: string | null;
  content?: string;
  iconType?: 'image' | 'text' | 'archive' | 'settings' | 'globe';
}

const STORAGE_KEY = 'webos_fs_v3';

const Finder: React.FC<{ user: UserProfile, theme: 'light' | 'dark' }> = ({ user, theme }) => {
  const [fs, setFs] = useState<FSItem[]>([]);
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [history, setHistory] = useState<(string | null)[]>([null]);
  const [historyIndex, setHistoryIndex] = useState(0);

  // Initialize File System
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setFs(JSON.parse(saved));
    } else {
      const initialFS: FSItem[] = [
        { id: 'root_drive', name: 'My Drive', type: 'folder', parentId: null },
        { id: 'projects', name: 'Projects', type: 'folder', parentId: 'root_drive' },
        { id: 'docs', name: 'Documents', type: 'folder', parentId: 'root_drive' },
        { id: 'downloads', name: 'Downloads', type: 'folder', parentId: 'root_drive' },
        { id: 'readme', name: 'ReadMe.txt', type: 'file', parentId: 'root_drive', content: 'Welcome to WebOS 3!', iconType: 'text' },
      ];
      setFs(initialFS);
      setCurrentFolderId('root_drive');
      setHistory(['root_drive']);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialFS));
    }
  }, []);

  useEffect(() => {
    if (fs.length > 0) localStorage.setItem(STORAGE_KEY, JSON.stringify(fs));
  }, [fs]);

  const currentFolder = useMemo(() => fs.find(f => f.id === currentFolderId), [fs, currentFolderId]);
  const currentItems = useMemo(() => fs.filter(item => item.parentId === currentFolderId), [fs, currentFolderId]);

  const navigateTo = (folderId: string | null) => {
    if (folderId === currentFolderId) return;
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(folderId);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setCurrentFolderId(folderId);
  };

  const goBack = () => {
    if (historyIndex > 0) {
      const newIdx = historyIndex - 1;
      setHistoryIndex(newIdx);
      setCurrentFolderId(history[newIdx]);
    }
  };

  const goForward = () => {
    if (historyIndex < history.length - 1) {
      const newIdx = historyIndex + 1;
      setHistoryIndex(newIdx);
      setCurrentFolderId(history[newIdx]);
    }
  };

  const createItem = (type: 'folder' | 'file') => {
    const name = prompt(`Enter ${type} name:`, `New ${type}`);
    if (!name) return;
    const newItem: FSItem = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      type,
      parentId: currentFolderId,
      content: type === 'file' ? '' : undefined,
      iconType: type === 'file' ? 'text' : undefined
    };
    setFs([...fs, newItem]);
  };

  const deleteItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Delete this item?')) return;
    setFs(fs.filter(item => item.id !== id));
  };

  const renderIcon = (item: FSItem) => {
    if (item.type === 'folder') return <Folder className="text-blue-400 fill-blue-400/20" />;
    if (item.iconType === 'text') return <FileText className="text-zinc-400" />;
    if (item.iconType === 'settings') return <Settings className="text-zinc-400" />;
    return <FileText className="text-zinc-400" />;
  };

  return (
    <div className={`h-full flex flex-col ${theme === 'dark' ? 'bg-[#1e1e1e] text-white' : 'bg-[#f6f6f6] text-black'}`}>
      {/* Toolbar */}
      <div className={`h-12 flex items-center justify-between px-4 border-b shrink-0 ${theme === 'dark' ? 'border-white/10' : 'border-black/5'}`}>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button onClick={goBack} disabled={historyIndex === 0} className="p-1 rounded hover:bg-black/5 disabled:opacity-10"><ChevronLeft size={18} /></button>
            <button onClick={goForward} disabled={historyIndex === history.length - 1} className="p-1 rounded hover:bg-black/5 disabled:opacity-10"><ChevronRight size={18} /></button>
          </div>
          <div className="flex items-center gap-1 overflow-hidden max-w-[200px] sm:max-w-none">
             <span className="text-[12px] font-bold opacity-30 truncate">WebOS</span>
             <span className="text-[12px] font-bold opacity-30">/</span>
             <span className="text-[12px] font-bold truncate">{currentFolder?.name || 'Home'}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex gap-1 mr-2">
            <button onClick={() => createItem('folder')} title="New Folder" className="p-2 rounded-lg hover:bg-black/5 opacity-60 hover:opacity-100 transition-all"><FolderPlus size={16} /></button>
            <button onClick={() => createItem('file')} title="New File" className="p-2 rounded-lg hover:bg-black/5 opacity-60 hover:opacity-100 transition-all"><FilePlus size={16} /></button>
          </div>
          <div className="w-[1px] h-4 bg-current opacity-10 mx-1" />
          <div className={`flex rounded-md border p-0.5 overflow-hidden ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`}>
             <button className="p-1 px-2 bg-blue-600/10 text-blue-500 rounded-md"><LayoutGrid size={14} /></button>
             <button className="p-1 px-2 opacity-40 hover:opacity-100"><List size={14} /></button>
          </div>
          <div className={`hidden sm:flex items-center gap-2 px-2 py-1 rounded-md border ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-black/5'}`}>
             <Search size={14} className="opacity-40" />
             <input type="text" placeholder="Search" className="bg-transparent outline-none text-[11px] w-24" />
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className={`w-48 h-full border-r overflow-y-auto custom-scrollbar p-3 space-y-4 shrink-0 ${theme === 'dark' ? 'bg-[#1a1a1a] border-white/5' : 'bg-[#e9e9e9]/50 border-black/5'}`}>
          <section>
            <div className="px-2 py-1.5 opacity-40 text-[10px] font-black uppercase tracking-widest">Favorites</div>
            <div className="space-y-0.5">
              {[
                { id: 'root_drive', name: 'My Drive', icon: <HardDrive size={14} /> },
                { id: 'docs', name: 'Documents', icon: <FileText size={14} /> },
                { id: 'downloads', name: 'Downloads', icon: <Download size={14} /> },
              ].map((item) => (
                <button 
                  key={item.id} 
                  onClick={() => navigateTo(item.id)}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[12px] font-medium transition-all ${currentFolderId === item.id ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-black/5'}`}
                >
                  <span className={currentFolderId === item.id ? 'text-white' : 'text-blue-500'}>{item.icon}</span>
                  <span className="truncate">{item.name}</span>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Content Grid */}
        <div className="flex-1 overflow-y-auto p-6 animate-fade-in" key={currentFolderId}>
          {currentItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center opacity-10">
               <Folder size={80} strokeWidth={1} />
               <p className="text-lg font-black uppercase tracking-widest mt-4">Empty Folder</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {currentItems.map(item => (
                <div 
                  key={item.id} 
                  className="group flex flex-col items-center gap-2 p-3 hover:bg-black/5 rounded-2xl cursor-pointer transition-all active:scale-95 text-center relative"
                  onDoubleClick={() => item.type === 'folder' && navigateTo(item.id)}
                >
                  <div className="relative w-16 h-16 flex items-center justify-center transition-transform group-hover:scale-110">
                    <div className="scale-[3] drop-shadow-md">{renderIcon(item)}</div>
                  </div>
                  <div className="w-full">
                    <p className={`text-[11px] font-bold truncate px-1 ${theme === 'dark' ? 'text-white/90' : 'text-gray-800'}`}>{item.name}</p>
                    <p className="text-[8px] font-black uppercase opacity-30">{item.type}</p>
                  </div>
                  <button 
                    onClick={(e) => deleteItem(item.id, e)}
                    className="absolute top-1 right-1 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 shadow-lg"
                  >
                    <Trash2 size={10} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Finder;
