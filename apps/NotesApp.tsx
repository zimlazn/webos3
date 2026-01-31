
import React, { useState, useEffect } from 'react';
import { 
  Folder, Share, Trash2, SquarePen, Grid, List, 
  Search, Sidebar, Mic, Paperclip, 
  Table, Type, MoreHorizontal, Clock, Plus
} from 'lucide-react';

interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
  folder: string;
}

const STORAGE_KEY = 'webos_notes_v3';

const NotesApp: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeFolder, setActiveFolder] = useState('All iCloud');

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      setNotes(parsed);
      if (parsed.length > 0) setSelectedId(parsed[0].id);
    }
  }, []);

  // Save to local storage on changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const activeNote = notes.find(n => n.id === selectedId) || null;

  const handleNewNote = () => {
    const newNote: Note = {
      id: Math.random().toString(36).substr(2, 9),
      title: 'New Note',
      content: '',
      date: new Date().toLocaleString([], { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      folder: 'Notes'
    };
    setNotes([newNote, ...notes]);
    setSelectedId(newNote.id);
  };

  const handleDeleteNote = (id: string) => {
    const updated = notes.filter(n => n.id !== id);
    setNotes(updated);
    if (selectedId === id) {
      setSelectedId(updated.length > 0 ? updated[0].id : null);
    }
  };

  const updateActiveNote = (content: string) => {
    if (!selectedId) return;
    const title = content.split('\n')[0].substring(0, 50) || 'New Note';
    setNotes(prev => prev.map(n => n.id === selectedId ? { ...n, content, title } : n));
  };

  const filteredNotes = notes.filter(n => {
    if (activeFolder === 'All iCloud') return true;
    return n.folder === activeFolder;
  });

  return (
    <div className={`h-full flex overflow-hidden ${theme === 'dark' ? 'bg-[#1e1e1e] text-white' : 'bg-white text-black'}`}>
      {/* Sidebar */}
      <div className={`w-52 border-r flex flex-col p-4 space-y-6 ${theme === 'dark' ? 'bg-black/10 border-white/5' : 'bg-[#f6f6f6] border-black/5'}`}>
        <div className="flex items-center justify-between px-1">
           <button className="opacity-40 hover:opacity-100"><Sidebar size={16} /></button>
           <div className="flex gap-2">
              <button onClick={handleNewNote} className="opacity-40 hover:opacity-100 text-orange-500"><SquarePen size={16} /></button>
           </div>
        </div>

        <section>
          <h3 className="px-2 mb-2 text-[10px] font-black uppercase tracking-widest opacity-30">iCloud</h3>
          <div className="space-y-0.5">
            {['All iCloud', 'Notes', 'Drafts', 'Projects'].map((folder) => (
              <button 
                key={folder}
                onClick={() => setActiveFolder(folder)}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[12px] font-medium transition-all ${activeFolder === folder ? 'bg-orange-500/10 text-orange-600' : 'hover:bg-black/5 opacity-80'}`}
              >
                <div className="flex items-center gap-2.5">
                   <Folder size={14} className={activeFolder === folder ? 'text-orange-500 fill-current' : ''} />
                   {folder}
                </div>
                <span className="opacity-40 text-[10px] font-bold">
                  {folder === 'All iCloud' ? notes.length : notes.filter(n => n.folder === folder).length}
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Note List */}
      <div className={`w-64 border-r flex flex-col ${theme === 'dark' ? 'bg-black/5 border-white/5' : 'bg-white border-black/5'}`}>
        <div className="p-3 border-b flex items-center gap-2">
           <button className="p-1 hover:bg-black/5 rounded-md opacity-40"><List size={14} /></button>
           <button className="p-1 hover:bg-black/5 rounded-md opacity-40"><Grid size={14} /></button>
           <div className="flex-1" />
           <button 
             onClick={() => selectedId && handleDeleteNote(selectedId)} 
             disabled={!selectedId}
             className="p-1 hover:bg-red-500/10 hover:text-red-500 rounded-md opacity-40 disabled:opacity-10"
           >
             <Trash2 size={14} />
           </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
           {filteredNotes.length === 0 ? (
             <div className="h-full flex flex-col items-center justify-center opacity-20 p-6 text-center">
               <SquarePen size={40} className="mb-3" />
               <p className="text-[11px] font-bold uppercase tracking-widest">No Notes in {activeFolder}</p>
             </div>
           ) : (
             filteredNotes.map(note => (
               <div 
                 key={note.id}
                 onClick={() => setSelectedId(note.id)}
                 className={`p-4 border-b cursor-pointer transition-all ${selectedId === note.id ? 'bg-orange-500/10 border-l-4 border-l-orange-500 pl-3' : theme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-black/5'}`}
               >
                 <h4 className="text-[13px] font-black truncate mb-0.5">{note.title}</h4>
                 <div className="flex gap-2 items-center">
                    <span className="text-[10px] opacity-40 whitespace-nowrap">{note.date.split(',')[0]}</span>
                    <p className="text-[11px] opacity-40 truncate">{note.content.split('\n').slice(1).join(' ') || 'No content'}</p>
                 </div>
               </div>
             ))
           )}
        </div>
      </div>

      {/* Editor Pane */}
      <div className="flex-1 flex flex-col relative">
        <div className={`h-12 border-b flex items-center justify-between px-6 ${theme === 'dark' ? 'border-white/5 bg-black/20' : 'bg-white border-black/5'}`}>
           <div className="flex items-center gap-5 opacity-50">
              <button onClick={handleNewNote} className="hover:opacity-100"><SquarePen size={18} /></button>
              <button className="hover:opacity-100"><Type size={18} /></button>
              <button className="hover:opacity-100"><List size={18} /></button>
              <button className="hover:opacity-100"><Mic size={18} /></button>
              <button className="hover:opacity-100"><Table size={18} /></button>
           </div>
           <div className="flex items-center gap-4">
              <button className="opacity-40 hover:opacity-100"><Share size={18} /></button>
              <button className="opacity-40 hover:opacity-100"><Search size={18} /></button>
           </div>
        </div>

        {activeNote ? (
          <div className="flex-1 flex flex-col p-10 animate-fade-in" key={selectedId}>
             <div className="max-w-3xl mx-auto w-full flex flex-col h-full">
                <div className="flex flex-col items-center mb-10 opacity-30">
                   <span className="text-[11px] font-bold uppercase tracking-widest">{activeNote.date}</span>
                </div>
                <textarea 
                   className={`flex-1 bg-transparent border-none outline-none text-[15px] font-medium leading-relaxed resize-none ${theme === 'dark' ? 'text-white/90' : 'text-gray-800'}`}
                   value={activeNote.content}
                   onChange={e => updateActiveNote(e.target.value)}
                   placeholder="Start typing your note..."
                   autoFocus
                />
             </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center opacity-10">
             <Plus size={80} strokeWidth={1} />
             <p className="text-xl font-black uppercase tracking-[0.3em] mt-4">Select or Create a Note</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotesApp;
