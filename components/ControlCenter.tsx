
import React, { useState, useMemo, useEffect } from 'react';
import { SystemSettings, FocusMode } from '../types';
import { 
  Wifi, Bluetooth, Moon, Sun, Volume2, Play, SkipBack, SkipForward,
  Layers, Camera, Maximize, Airplay, Timer, ChevronLeft, Plus, 
  Gamepad2, Briefcase, Bed, BookOpen, Star, Sparkles, Check
} from 'lucide-react';

const IconMap: Record<string, React.FC<any>> = { Moon, Gamepad2, Briefcase, Bed, BookOpen, Star, Sparkles };

interface ControlCenterProps {
  settings: SystemSettings;
  setSettings: (s: SystemSettings) => void;
  onClose: () => void;
}

const Island: React.FC<{ 
  children?: React.ReactNode, 
  className?: string, 
  delay?: number, 
  exitDelay?: number,
  onClick?: () => void, 
  active?: boolean, 
  isClosing?: boolean 
}> = ({ children, className = "", delay = 0, exitDelay = 0, onClick, active = false, isClosing = false }) => (
  <div 
    onClick={onClick}
    className={`bg-white/15 backdrop-blur-[80px] border border-white/20 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5),inset_0_2px_2px_rgba(255,255,255,0.35),inset_0_-2px_2px_rgba(0,0,0,0.25)] transition-all duration-300 ${className} ${isClosing ? 'animate-control-exit' : 'animate-control-entrance'} ${onClick ? 'cursor-pointer active:scale-[0.98]' : ''} ${active ? 'ring-2 ring-white/30 border-white/40' : ''}`}
    style={{ animationDelay: isClosing ? `${exitDelay}ms` : `${delay}ms` }}
  >
    {children}
  </div>
);

const ControlCenter: React.FC<ControlCenterProps> = ({ settings, setSettings, onClose }) => {
  const [view, setView] = useState<'main' | 'focus' | 'create-focus'>('main');
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(onClose, 400);
  };

  const isDark = settings.theme === 'dark' || (settings.theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  const activeFocus = useMemo(() => settings.focusModes.find(f => f.id === settings.activeFocusId), [settings.focusModes, settings.activeFocusId]);

  const toggleTheme = () => setSettings({ ...settings, theme: isDark ? 'light' : 'dark' });
  const toggleNightShift = () => setSettings({ ...settings, nightLight: !settings.nightLight });

  const selectFocus = (id: string | null) => {
    setSettings({ ...settings, activeFocusId: settings.activeFocusId === id ? null : id });
  };

  return (
    <div 
      className={`fixed top-11 right-3 w-[330px] z-[8001] pointer-events-auto transition-all duration-300 ${isClosing ? 'pointer-events-none' : ''}`} 
      onClick={(e) => e.stopPropagation()}
    >
      {view === 'main' && (
        <div key="main-view" className="flex flex-col gap-3">
          {/* Connectivity & Media Row */}
          <div className="grid grid-cols-2 gap-3">
            <Island delay={50} exitDelay={200} isClosing={isClosing} className="rounded-[2.2rem] p-3.5 flex flex-col gap-3.5">
               <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center shadow-blue-500/50"><Wifi size={18} strokeWidth={3} className="text-white" /></div>
                  <div className="flex flex-col min-w-0"><span className="text-white font-bold text-[12px] leading-tight">Wi-Fi</span><span className="text-white/40 text-[9px] font-black truncate uppercase tracking-widest">Home</span></div>
               </div>
               <div className="flex gap-2.5">
                  <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white transition-all hover:bg-white/20"><Bluetooth size={18} strokeWidth={2.5} /></button>
                  <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white transition-all hover:bg-white/20"><Airplay size={18} strokeWidth={2.5} /></button>
               </div>
            </Island>
            <Island delay={110} exitDelay={180} isClosing={isClosing} className="rounded-[2.2rem] p-3.5 flex flex-col items-center justify-between">
               <div className="flex items-center gap-2.5 w-full"><div className="w-9 h-9 rounded-xl overflow-hidden shrink-0 border border-white/10"><img src="https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/37.png" className="w-full h-full object-cover" alt="" /></div><div className="flex flex-col min-w-0 flex-1"><span className="text-white font-black text-[11px] truncate">Besties</span><span className="text-white/30 text-[8px] font-bold">Black Country...</span></div></div>
               <div className="flex items-center gap-3.5"><button className="text-white/30 hover:text-white transition-colors"><SkipBack size={16} fill="currentColor" /></button><button className="text-white hover:scale-110 transition-transform"><Play size={20} fill="currentColor" /></button><button className="text-white/30 hover:text-white transition-colors"><SkipForward size={16} fill="currentColor" /></button></div>
            </Island>
          </div>

          {/* Focus & Grid Row */}
          <div className="grid grid-cols-2 gap-3">
             <Island delay={170} exitDelay={140} isClosing={isClosing} onClick={() => setView('focus')} active={!!settings.activeFocusId} className="rounded-[1.8rem] px-4 py-3.5 flex items-center gap-2.5 hover:bg-white/5 transition-colors">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white ${activeFocus ? activeFocus.color : 'bg-white/10'}`}>{activeFocus ? React.createElement(IconMap[activeFocus.icon] || Moon, { size: 14, fill: "currentColor" }) : <Moon size={14} fill="currentColor" />}</div>
                <span className="text-white font-bold text-[13px] truncate">{activeFocus ? activeFocus.name : 'Focus'}</span>
             </Island>
             <div className="grid grid-cols-2 gap-3">
                <Island delay={230} exitDelay={120} isClosing={isClosing} className="rounded-[1.8rem] flex items-center justify-center text-white hover:bg-white/5 transition-colors"><Maximize size={18} /></Island>
                <Island delay={290} exitDelay={100} isClosing={isClosing} className="rounded-[1.8rem] flex items-center justify-center text-white hover:bg-white/5 transition-colors"><Layers size={18} /></Island>
             </div>
          </div>

          {/* Sliders Column */}
          <div className="flex flex-col gap-3">
            <Island delay={350} exitDelay={70} isClosing={isClosing} className="rounded-[2.2rem] p-3.5">
               <span className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em] ml-2.5 mb-2 block">Display</span>
               <div className="flex items-center gap-3.5 px-1.5"><Sun size={14} className="text-white/30 shrink-0" /><div className="flex-1 relative h-6"><input type="range" min="0" max="100" value={settings.brightness} onChange={e => setSettings({...settings, brightness: parseInt(e.target.value)})} className="tahoe-slider-global" /></div><Sun size={18} className="text-white/50 shrink-0" /></div>
            </Island>
            <Island delay={410} exitDelay={40} isClosing={isClosing} className="rounded-[2.2rem] p-3.5">
               <span className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em] ml-2.5 mb-2 block">Sound</span>
               <div className="flex items-center gap-3.5 px-1.5"><Volume2 size={14} className="text-white/30 shrink-0" /><div className="flex-1 relative h-6"><input type="range" min="0" max="100" value={settings.volume} onChange={e => setSettings({...settings, volume: parseInt(e.target.value)})} className="tahoe-slider-global" /></div><div className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center shrink-0"><div className="w-1.5 h-1.5 rounded-full bg-white/90" /></div></div>
            </Island>
          </div>

          {/* Round Actions */}
          <div className="grid grid-cols-4 gap-3 px-0.5 mt-1">
             {[ 
               { id: 'theme', icon: Moon, action: toggleTheme, color: isDark ? 'bg-white text-black' : 'bg-white/10 text-white', fill: isDark ? "currentColor" : "none" }, 
               { id: 'night', icon: Sun, action: toggleNightShift, color: settings.nightLight ? 'bg-orange-500 text-white' : 'bg-white/10 text-white' }, 
               { id: 'timer', icon: Timer, action: () => {}, color: 'bg-white/10 text-white' }, 
               { id: 'camera', icon: Camera, action: () => {}, color: 'bg-white/10 text-white' } 
             ].map((btn, i) => (
               <button 
                  key={btn.id} 
                  onClick={btn.action} 
                  className={`aspect-square rounded-full flex items-center justify-center border transition-all duration-300 ${isClosing ? 'animate-control-exit' : 'animate-control-entrance'} ${btn.color} border-white/10 hover:scale-105 active:scale-95`} 
                  style={{ animationDelay: isClosing ? '0ms' : `${470 + (i * 40)}ms` }}
               >
                 <btn.icon size={20} fill={btn.fill || 'none'} />
               </button>
             ))}
          </div>

          <div className="flex justify-center mt-2">
            <button 
              onClick={handleClose} 
              className={`px-8 py-2.5 rounded-full bg-white/10 border border-white/10 text-white font-black text-[9px] uppercase tracking-[0.3em] transition-all hover:bg-white/20 active:scale-95 ${isClosing ? 'animate-control-exit' : 'animate-control-entrance'}`} 
              style={{ animationDelay: isClosing ? '0ms' : '650ms' }}
            >
              Done
            </button>
          </div>
        </div>
      )}

      {view === 'focus' && (
        <div key="focus-view" className="flex flex-col gap-3 animate-fade-in">
          <Island delay={50} className="rounded-[1.8rem] p-2">
            <button 
              onClick={() => setView('main')}
              className="flex items-center gap-3 px-3 py-2 w-full text-white hover:bg-white/10 rounded-xl transition-all"
            >
              <ChevronLeft size={18} />
              <span className="text-[13px] font-bold">Focus</span>
            </button>
          </Island>

          <div className="flex flex-col gap-2">
            {settings.focusModes.map((mode, i) => (
              <Island 
                key={mode.id} 
                delay={100 + (i * 60)} 
                onClick={() => selectFocus(mode.id)}
                active={settings.activeFocusId === mode.id}
                className="rounded-[1.5rem] px-4 py-3 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white transition-all ${settings.activeFocusId === mode.id ? mode.color : 'bg-white/10 group-hover:bg-white/20'}`}>
                    {React.createElement(IconMap[mode.icon] || Moon, { size: 16, fill: settings.activeFocusId === mode.id ? "currentColor" : "none" })}
                  </div>
                  <span className="text-white font-bold text-[13px]">{mode.name}</span>
                </div>
                {settings.activeFocusId === mode.id && <Check size={16} className="text-white/60" />}
              </Island>
            ))}
          </div>

          <Island delay={100 + (settings.focusModes.length * 60)} className="rounded-[1.5rem] p-1.5">
             <button className="w-full flex items-center justify-center gap-2 py-2.5 text-white/40 hover:text-white transition-all hover:bg-white/5 rounded-xl">
                <Plus size={16} />
                <span className="text-[11px] font-black uppercase tracking-widest">New Focus</span>
             </button>
          </Island>
        </div>
      )}
    </div>
  );
};

export default ControlCenter;
