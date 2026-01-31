
import React, { useState, useEffect } from 'react';
// Added X to imports to fix "Cannot find name 'X'" error
import { Type, Square, Circle as CircleIcon, MousePointer2, Eraser, Share, Search, ZoomIn, ZoomOut, X } from 'lucide-react';

interface BoardItem {
  id: string;
  type: 'text' | 'shape';
  content: string;
  x: number;
  y: number;
  color: string;
}

const FreeformApp: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const [items, setItems] = useState<BoardItem[]>([]);
  const [tool, setTool] = useState<'pointer' | 'text' | 'shape'>('pointer');

  useEffect(() => {
    const saved = localStorage.getItem('webos_freeform_v3');
    if (saved) setItems(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('webos_freeform_v3', JSON.stringify(items));
  }, [items]);

  const addItem = (type: 'text' | 'shape') => {
    const newItem: BoardItem = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      content: type === 'text' ? 'New Thought' : 'rect',
      x: 100 + Math.random() * 300,
      y: 100 + Math.random() * 300,
      color: 'blue'
    };
    setItems([...items, newItem]);
  };

  const removeItem = (id: string) => {
     setItems(items.filter(i => i.id !== id));
  };

  return (
    <div className={`h-full flex flex-col ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-white'}`}>
       {/* Toolbar - Floating Island Style */}
       <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 p-1.5 rounded-2xl glass border shadow-2xl backdrop-blur-3xl">
          <button onClick={() => setTool('pointer')} className={`p-3 rounded-xl transition-all ${tool === 'pointer' ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-black/5 opacity-60'}`}><MousePointer2 size={20}/></button>
          <div className="w-[1px] h-6 bg-current opacity-10 mx-1" />
          <button onClick={() => addItem('text')} className="p-3 rounded-xl hover:bg-black/5 opacity-60 active:scale-95 transition-all"><Type size={20}/></button>
          <button onClick={() => addItem('shape')} className="p-3 rounded-xl hover:bg-black/5 opacity-60 active:scale-95 transition-all"><Square size={20}/></button>
          <div className="w-[1px] h-6 bg-current opacity-10 mx-1" />
          <button className="p-3 rounded-xl hover:bg-black/5 opacity-60 active:scale-95 transition-all"><Eraser size={20}/></button>
       </div>

       {/* Bottom Controls */}
       <div className="absolute bottom-6 right-6 z-50 flex items-center gap-2">
          <div className="flex items-center gap-1 p-1 rounded-xl glass border shadow-xl">
             <button className="p-2 rounded-lg hover:bg-black/5 opacity-60"><ZoomOut size={16}/></button>
             <span className="text-[10px] font-black w-10 text-center opacity-40">100%</span>
             <button className="p-2 rounded-lg hover:bg-black/5 opacity-60"><ZoomIn size={16}/></button>
          </div>
          <button className="p-3 rounded-full glass border shadow-xl opacity-60 hover:opacity-100 transition-all"><Share size={20}/></button>
       </div>

       {/* Infinite-feel Grid Background */}
       <div className="flex-1 relative overflow-hidden bg-[radial-gradient(#888_1px,transparent_1px)] [background-size:24px_24px] opacity-10"></div>
       
       <div className="absolute inset-0 overflow-auto custom-scrollbar p-20">
          {items.map(item => (
            <div key={item.id} className="absolute group" style={{ left: item.x, top: item.y }}>
               {item.type === 'text' ? (
                 <div className={`p-4 rounded-xl border-2 border-transparent hover:border-blue-500/30 transition-all cursor-move ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
                    <input 
                      defaultValue={item.content}
                      onBlur={e => {
                        setItems(items.map(i => i.id === item.id ? { ...i, content: e.target.value } : i));
                      }}
                      className="bg-transparent border-none outline-none text-xl font-bold tracking-tight"
                    />
                 </div>
               ) : (
                 <div className="w-32 h-32 rounded-2xl bg-blue-500/20 border-2 border-blue-500/40 flex items-center justify-center group-hover:scale-105 transition-all cursor-move">
                    <CircleIcon size={40} className="text-blue-500 opacity-40" />
                 </div>
               )}
               <button onClick={() => removeItem(item.id)} className="absolute -top-3 -right-3 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"><X size={10}/></button>
            </div>
          ))}
       </div>
    </div>
  );
};

export default FreeformApp;
