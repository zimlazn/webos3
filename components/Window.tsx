
import React, { useState, useEffect, useRef } from 'react';
import { TilingState, SystemSettings } from '../types';
import { Layout, Maximize2, Columns, PanelLeft, PanelRight, X, Minus, Plus, ExternalLink } from 'lucide-react';

interface WindowProps {
  id: string;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
  onMinimize: () => void;
  onRestore?: () => void;
  onMaximize: () => void;
  onTile: (state: TilingState) => void;
  onOpenExternal?: () => void; 
  isFocused: boolean;
  isMaximized: boolean;
  isMinimized: boolean;
  tilingState: TilingState;
  onFocus: () => void;
  theme: 'light' | 'dark';
  settings: SystemSettings;
  initialWidth?: number;
  initialHeight?: number;
}

const Window: React.FC<WindowProps> = ({ 
  title, children, onClose, onMinimize, onMaximize, onTile, onOpenExternal,
  isFocused, isMaximized, isMinimized, tilingState, onFocus, theme, settings,
  initialWidth = 760, initialHeight = 540
}) => {
  const [position, setPosition] = useState({ x: 100 + Math.random() * 60, y: 80 + Math.random() * 40 });
  const [size, setSize] = useState({ width: initialWidth, height: initialHeight });
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isClosing, setIsClosing] = useState(false);
  const [isOpening, setIsOpening] = useState(true);
  
  const [showSnapMenu, setShowSnapMenu] = useState(false);
  const snapMenuTimer = useRef<number | null>(null);
  const [snapPreview, setSnapPreview] = useState<TilingState>('none');
  const dragHoldTimer = useRef<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsOpening(false), 400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isFocused || isMinimized || isClosing) return;
      if (e.ctrlKey) {
        switch (e.key) {
          case 'ArrowLeft': e.preventDefault(); onTile('left'); break;
          case 'ArrowRight': e.preventDefault(); onTile('right'); break;
          case 'ArrowUp': e.preventDefault(); onTile('full'); break;
          case 'ArrowDown': e.preventDefault(); onTile('none'); break;
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFocused, isMinimized, isClosing, onTile]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isMaximized || tilingState !== 'none') return;
    onFocus();
    setIsDragging(true);
    setDragOffset({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleGlobalMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      const newX = e.clientX - dragOffset.x;
      const newY = e.clientY - dragOffset.y;
      setPosition({ x: newX, y: newY });
      if (settings.dragToTileEnabled) {
        if (e.clientX < 30) {
            if (!dragHoldTimer.current) dragHoldTimer.current = window.setTimeout(() => setSnapPreview('left'), 200);
        } else if (e.clientX > window.innerWidth - 30) {
            if (!dragHoldTimer.current) dragHoldTimer.current = window.setTimeout(() => setSnapPreview('right'), 200);
        } else if (e.clientY < 40) {
            if (!dragHoldTimer.current) dragHoldTimer.current = window.setTimeout(() => setSnapPreview('full'), 200);
        } else {
            if (dragHoldTimer.current) { clearTimeout(dragHoldTimer.current); dragHoldTimer.current = null; }
            setSnapPreview('none');
        }
      }
    } else if (isResizing) {
      setSize({ width: Math.max(300, e.clientX - position.x), height: Math.max(200, e.clientY - position.y) });
    }
  };

  const handleGlobalMouseUp = () => {
    if (isDragging && snapPreview !== 'none') onTile(snapPreview);
    setIsDragging(false);
    setIsResizing(false);
    setSnapPreview('none');
    if (dragHoldTimer.current) { clearTimeout(dragHoldTimer.current); dragHoldTimer.current = null; }
  };

  useEffect(() => {
    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleGlobalMouseMove);
      window.addEventListener('mouseup', handleGlobalMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      window.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging, isResizing, position, dragOffset, snapPreview]);

  const initiateClose = () => {
    setIsClosing(true);
    setTimeout(onClose, 300); 
  };

  useEffect(() => {
    const handleCloseEvent = () => { if (isFocused) initiateClose(); };
    window.addEventListener('close-focused-window', handleCloseEvent);
    return () => window.removeEventListener('close-focused-window', handleCloseEvent);
  }, [isFocused]);

  const getWindowStyles = (): React.CSSProperties => {
    const isReducingMotion = settings.reduceMotion;
    const base: React.CSSProperties = {
      position: 'absolute',
      zIndex: isFocused ? 500 : 400,
      transition: (isDragging || isResizing || isReducingMotion) ? 'none' : 'all 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
      pointerEvents: isMinimized || isClosing || isOpening ? 'none' : 'auto',
      transformOrigin: isMinimized ? 'center bottom' : 'center center',
      willChange: 'transform, opacity, filter',
    };

    if (isMinimized) {
        // Target vertical center of the dock (approx 40px from bottom)
        const targetX = (window.innerWidth / 2) - (size.width / 2) - position.x;
        const targetY = (window.innerHeight - 40) - position.y;
        return { 
            ...base, 
            transform: `translate3d(${targetX}px, ${targetY}px, 0) scale3d(0.01, 0.01, 1) rotate(5deg)`, 
            opacity: 0, 
            filter: 'blur(30px) saturate(2.5)', 
            zIndex: -1 
        };
    }

    if (tilingState === 'full' || isMaximized) {
        return { ...base, width: '100%', height: '100%', left: 0, top: 0, borderRadius: 0, boxShadow: 'none' };
    }
    
    if (tilingState === 'left') {
        return { ...base, width: '50%', height: 'calc(100% - 32px)', left: 0, top: '32px', borderRadius: 0 };
    }
    if (tilingState === 'right') {
        return { ...base, width: '50%', height: 'calc(100% - 32px)', left: '50%', top: '32px', borderRadius: 0 };
    }

    return { 
      ...base, width: `${size.width}px`, height: `${size.height}px`, left: `${position.x}px`, top: `${position.y}px`,
      borderRadius: '1.5rem', boxShadow: isFocused ? '0 50px 100px -20px rgba(0,0,0,0.5)' : '0 20px 40px -10px rgba(0,0,0,0.3)',
    };
  };

  const handleGreenHover = (enter: boolean) => {
    if (!settings.windowTilingEnabled) return;
    if (enter) {
        snapMenuTimer.current = window.setTimeout(() => setShowSnapMenu(true), 400);
    } else {
        if (snapMenuTimer.current) clearTimeout(snapMenuTimer.current);
        setShowSnapMenu(false);
    }
  };

  const windowClasses = [
    'flex flex-col overflow-hidden',
    isFocused ? 'ring-1 ring-white/20' : 'opacity-98',
    theme === 'dark' ? 'glass-dark' : 'glass',
    'spring-animation',
    isOpening ? 'animate-mac-open' : '',
    isClosing ? 'animate-mac-close' : ''
  ].filter(Boolean).join(' ');

  const getSnapPreviewStyles = (): React.CSSProperties => {
    const base: React.CSSProperties = {
      position: 'fixed', zIndex: 1000, pointerEvents: 'none', backdropFilter: 'blur(10px) saturate(150%)',
      background: 'rgba(255,255,255,0.08)', border: '1.5px solid rgba(255,255,255,0.3)', borderRadius: '2rem',
      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
    };
    if (snapPreview === 'left') return { ...base, top: '40px', bottom: '12px', left: '12px', width: 'calc(50% - 18px)' };
    if (snapPreview === 'right') return { ...base, top: '40px', bottom: '12px', right: '12px', width: 'calc(50% - 18px)' };
    if (snapPreview === 'full') return { ...base, top: '40px', bottom: '12px', left: '12px', right: '12px' };
    return { ...base, opacity: 0, scale: 0.95 };
  };

  return (
    <>
      {snapPreview !== 'none' && <div className="animate-snap-preview" style={getSnapPreviewStyles()} />}
      <div className={windowClasses} style={getWindowStyles()} onClick={onFocus}>
        <div className={`h-11 flex items-center justify-between px-5 cursor-default shrink-0 transition-colors ${theme === 'dark' ? 'bg-white/5' : 'bg-black/5'}`} onMouseDown={handleMouseDown} onDoubleClick={onMaximize}>
          <div className="flex items-center gap-2 w-20">
            <button onClick={(e) => { e.stopPropagation(); initiateClose(); }} className="w-3.5 h-3.5 rounded-full bg-red-500 border border-black/10 shadow-sm flex items-center justify-center group/ctrl active:brightness-75 transition-colors hover:bg-red-600">
               <span className="text-[8px] text-red-900 opacity-0 group-hover/ctrl:opacity-100 font-bold">✕</span>
            </button>
            <button onClick={(e) => { e.stopPropagation(); onMinimize(); }} className="w-3.5 h-3.5 rounded-full bg-yellow-500 border border-black/10 shadow-sm flex items-center justify-center group/ctrl active:brightness-75 transition-colors hover:bg-yellow-600">
               <span className="text-[8px] text-yellow-900 opacity-0 group-hover/ctrl:opacity-100 font-bold mb-0.5">−</span>
            </button>
            <div className="relative" onMouseEnter={() => handleGreenHover(true)} onMouseLeave={() => handleGreenHover(false)}>
                <button onClick={(e) => { e.stopPropagation(); onMaximize(); }} className="w-3.5 h-3.5 rounded-full bg-green-500 border border-black/10 shadow-sm flex items-center justify-center group/ctrl active:brightness-75 transition-colors hover:bg-green-600">
                   <span className="text-[8px] text-green-900 opacity-0 group-hover/ctrl:opacity-100 font-bold">+</span>
                </button>
                {showSnapMenu && (
                  <div className={`absolute left-0 top-6 w-56 p-1.5 rounded-[1.2rem] shadow-[0_30px_60px_rgba(0,0,0,0.5)] z-[600] animate-fade-in border backdrop-blur-[60px] ${theme === 'dark' ? 'bg-black/40 border-white/10' : 'bg-white/60 border-black/10'}`}>
                     {[
                       { label: 'Tile Window to Left', icon: PanelLeft, state: 'left' },
                       { label: 'Tile Window to Right', icon: PanelRight, state: 'right' },
                       { label: 'Enter Full Screen', icon: Maximize2, state: 'full' }
                     ].map(opt => (
                       <button key={opt.state} onClick={(e) => { e.stopPropagation(); onTile(opt.state as TilingState); setShowSnapMenu(false); }} className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[12px] font-bold transition-all hover:bg-blue-600 hover:text-white group/opt`}>
                         <opt.icon size={14} className="opacity-60 group-hover/opt:opacity-100" />
                         {opt.label}
                       </button>
                     ))}
                     <div className={`h-[1px] my-1 ${theme === 'dark' ? 'bg-white/10' : 'bg-black/5'}`} />
                     <button onClick={() => { onTile('none'); setShowSnapMenu(false); }} className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[12px] font-bold transition-all hover:bg-black/10">
                       <Layout size={14} className="opacity-60" /> Restore Previous Size
                     </button>
                  </div>
                )}
            </div>
          </div>
          <div className={`text-[13px] font-bold flex items-center gap-2 truncate ${theme === 'dark' ? 'text-white/80' : 'text-gray-700'}`}>{title}</div>
          <div className="w-20 flex justify-end">
            {onOpenExternal && (
               <button onClick={(e) => { e.stopPropagation(); onOpenExternal(); }} title="Open in Real Browser" className={`p-1.5 rounded-lg transition-all hover:bg-blue-600 hover:text-white ${theme === 'dark' ? 'text-white/40' : 'text-black/40'}`}>
                 <ExternalLink size={14} />
               </button>
            )}
          </div>
        </div>
        <div className="flex-1 overflow-hidden relative bg-transparent">{children}</div>
        {!isMaximized && tilingState === 'none' && <div className="resize-handle" onMouseDown={(e) => { e.stopPropagation(); onFocus(); setIsResizing(true); }} style={{ cursor: 'nwse-resize' }} />}
      </div>
    </>
  );
};

export default Window;
