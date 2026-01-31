
import React, { useState, useEffect } from 'react';
import { UserProfile, SystemSettings } from '../types';
import { 
  Lock, Wifi, Battery, Edit2, 
  CloudSun, Zap, Check, Type, MessageSquare, ChevronDown
} from 'lucide-react';

interface LockScreenProps {
  user: UserProfile;
  settings: SystemSettings;
  setSettings: (s: SystemSettings | ((prev: SystemSettings) => SystemSettings)) => void;
  onUnlock: () => void;
}

const LockScreen: React.FC<LockScreenProps> = ({ user, settings, setSettings, onUnlock }) => {
  const [password, setPassword] = useState('');
  const [time, setTime] = useState(new Date());
  const [isPromptVisible, setIsPromptVisible] = useState(false);
  const [isCustomizing, setIsCustomizing] = useState(false);
  const [error, setError] = useState(false);
  
  const ls = settings.lockScreen;
  const isDark = settings.theme === 'dark';

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = () => {
    const h = time.getHours();
    const m = time.getMinutes();
    
    const toRoman = (num: number) => {
      if (num === 0) return 'O';
      const lookup: any = {M:1000,CM:900,D:500,CD:400,C:100,XC:90,L:50,XL:40,X:10,IX:9,V:5,IV:4,I:1};
      let roman = '';
      for (let i in lookup) {
        while (num >= lookup[i]) { roman += i; num -= lookup[i]; }
      }
      return roman;
    };

    const toArabic = (num: number) => {
      const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
      return num.toString().split('').map(d => digits[parseInt(d)]).join('');
    };

    if (ls.clockType === 'roman') return `${toRoman(h)}:${toRoman(m)}`;
    if (ls.clockType === 'arabic') return `${toArabic(h)}:${toArabic(m)}`;
    return time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  };

  const getFontClass = (fontName: string) => {
    switch(fontName) {
      case 'serif': return 'font-serif-mac font-medium';
      case 'mono': return 'font-mono-mac font-bold';
      case 'rounded': return 'font-rounded-mac font-bold';
      case 'display': return 'font-sans-mac font-black tracking-tighter';
      case 'thin': return 'font-sans-mac font-thin tracking-wider';
      case 'condensed': return 'font-sans-mac font-black tracking-tighter scale-x-[0.8] origin-center';
      case 'italic': return 'font-serif-mac italic font-medium';
      case 'stencil': return 'font-stencil-mac font-normal tracking-tight';
      default: return 'font-sans-mac font-black';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === user.password || !user.password) {
      onUnlock();
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
      setPassword('');
    }
  };

  const updateLS = (update: any) => {
    // CRITICAL FIX: Use functional update to avoid stale settings state during rapid edits
    setSettings(prev => ({
      ...prev,
      lockScreen: {
        ...prev.lockScreen,
        ...update
      }
    }));
  };

  const toggleWidget = (id: string) => {
    const widgets = ls.widgets;
    const newWidgets = widgets.includes(id) ? widgets.filter(w => w !== id) : [...widgets, id];
    updateLS({ widgets: newWidgets });
  };

  // Dynamic Theme Palette
  const themeTextColor = isDark ? 'text-white' : 'text-slate-900';
  const themeSecondaryColor = isDark ? 'text-white/40' : 'text-slate-500';
  const themeGlassClass = isDark ? 'glass-dark border-white/10' : 'glass border-black/10';
  const themeInputClass = isDark ? 'bg-white/10 text-white placeholder-white/40' : 'bg-black/5 text-black placeholder-black/30';
  const themeEditorIconBg = isDark ? 'bg-white/10' : 'bg-black/5';

  const fonts = ['inter', 'serif', 'mono', 'rounded', 'display', 'thin', 'condensed', 'italic', 'stencil'];

  return (
    <div 
      className={`h-full w-full bg-cover bg-center flex flex-col items-center transition-all duration-1000 select-none overflow-hidden relative`}
      style={{ backgroundImage: `url(${settings.wallpaper})` }}
      onDoubleClick={() => !isPromptVisible && setIsCustomizing(true)}
    >
      {/* Dynamic Background Overlays */}
      <div className={`absolute inset-0 transition-all duration-700 ${isCustomizing ? 'backdrop-blur-3xl' : 'backdrop-blur-[10px]'} ${isDark ? 'bg-black/25' : 'bg-white/15'}`} />
      <div className={`absolute inset-0 bg-gradient-to-b via-transparent pointer-events-none ${isDark ? 'from-black/20 to-black/60' : 'from-white/10 to-white/30'}`} />

      {/* Top Status */}
      <div className={`absolute top-0 w-full px-4 sm:px-8 py-4 sm:py-6 flex justify-end items-center gap-3 sm:gap-5 z-20 ${themeTextColor}`}>
         <Wifi size={16} className="opacity-80" /><Battery size={18} className="rotate-90 opacity-60" />
      </div>

      {/* Movable Responsive Clock - Compact & Elegant Scale */}
      <div 
        className={`absolute z-30 transition-all duration-500 flex flex-col items-center ${themeTextColor} ${getFontClass(ls.clockFont)} ${isPromptVisible ? 'opacity-20 scale-90 blur-xl' : 'opacity-100 scale-100 blur-0'}`}
        style={{ 
          left: `${ls.clockPos.x}%`, 
          top: `${ls.clockPos.y}%`, 
          transform: 'translate(-50%, -50%)',
          pointerEvents: isCustomizing ? 'auto' : 'none',
          textShadow: isDark ? '0 4px 40px rgba(0,0,0,0.5)' : '0 4px 30px rgba(255,255,255,0.3)'
        }}
      >
        <div className="text-center group px-4">
          <p className="text-xs sm:text-base md:text-lg font-bold mb-1 sm:mb-2 tracking-tight opacity-70">
            {time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
          <h1 className="text-[12vw] sm:text-[90px] md:text-[120px] tracking-tighter leading-none font-bold">
            {formatTime()}
          </h1>
          {ls.message && (
            <p className={`text-xs sm:text-sm font-medium mt-2 sm:mt-4 italic max-w-[200px] sm:max-w-md ${isDark ? 'opacity-60' : 'opacity-50'}`}>
              "{ls.message}"
            </p>
          )}
        </div>
        {isCustomizing && <div className="absolute -inset-4 sm:-inset-8 border-2 border-current border-dashed rounded-[1.5rem] sm:rounded-[3rem] animate-pulse opacity-30" />}
      </div>

      {/* Compact Login Area */}
      <div className={`relative z-10 flex flex-col items-center transition-all duration-700 mt-[50vh] -translate-y-1/2 ${isCustomizing ? 'opacity-0 scale-90 blur-xl pointer-events-none' : 'opacity-100'}`}>
        {!isPromptVisible ? (
          <button onClick={() => setIsPromptVisible(true)} className="flex flex-col items-center gap-3 sm:gap-4 group">
            <div className="relative">
              <div className={`w-16 h-16 sm:w-24 sm:h-24 rounded-full flex items-center justify-center shadow-xl border-4 overflow-hidden group-hover:scale-105 transition-all duration-300 ${isDark ? 'bg-white/10 border-white/20' : 'bg-black/5 border-black/10'}`}>
                 <img src={user.avatarUrl} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 right-0 bg-blue-600 rounded-full p-1 sm:p-1.5 border-2 border-black/10 shadow-lg group-hover:rotate-12 transition-transform">
                <Lock size={10} className="text-white" />
              </div>
            </div>
            <div className="text-center">
              <h2 className={`text-xl sm:text-2xl font-black tracking-tighter ${themeTextColor}`}>{user.username}</h2>
              <div className={`flex items-center justify-center gap-1.5 mt-1 transition-opacity ${themeSecondaryColor} group-hover:opacity-100`}>
                <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.4em]">Unlock</span>
                <ChevronDown size={12} className="animate-bounce" />
              </div>
            </div>
          </button>
        ) : (
          <div className="animate-fade-in w-full max-w-[240px] sm:max-w-[320px] flex flex-col items-center gap-5 sm:gap-6">
            <form onSubmit={handleSubmit} className="w-full">
              <div className={`relative w-full transition-all duration-300 ${error ? 'animate-shake' : ''}`}>
                <input 
                  autoFocus type="password" placeholder="Password"
                  className={`w-full backdrop-blur-[100px] border rounded-[1.5rem] sm:rounded-[2rem] px-6 sm:px-8 py-3 text-center font-bold text-base sm:text-xl transition-all shadow-xl outline-none focus:ring-4 focus:ring-blue-500/20 ${themeInputClass} ${isDark ? 'border-white/10' : 'border-black/5'}`}
                  value={password} onChange={e => setPassword(e.target.value)}
                />
              </div>
            </form>
            <button 
              onClick={() => setIsPromptVisible(false)} 
              className={`px-6 py-1.5 rounded-full text-[8px] sm:text-[9px] font-black uppercase tracking-[0.3em] transition-all border ${isDark ? 'bg-white/5 hover:bg-white/10 text-white border-white/10' : 'bg-black/5 hover:bg-black/10 text-black border-black/10'}`}
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Compact Widgets */}
      <div className={`absolute bottom-8 sm:bottom-12 z-30 flex gap-3 sm:gap-4 transition-all duration-700 ${isCustomizing || isPromptVisible ? 'opacity-0 scale-90' : 'opacity-100 scale-100'}`}>
         {ls.widgets.includes('weather') && (
           <div className={`p-3 sm:p-4 rounded-[1.5rem] sm:rounded-[2rem] flex flex-col items-center gap-0.5 sm:gap-1 border w-20 sm:w-24 shadow-xl ${themeGlassClass}`}>
              <CloudSun size={16} className="text-yellow-400" />
              <div className="text-center">
                <span className={`text-sm sm:text-base font-black block leading-none ${themeTextColor}`}>24°</span>
                <span className={`text-[7px] sm:text-[8px] font-bold uppercase tracking-widest opacity-40 ${themeTextColor}`}>Sunny</span>
              </div>
           </div>
         )}
         {ls.widgets.includes('battery') && (
           <div className={`p-3 sm:p-4 rounded-[1.5rem] sm:rounded-[2rem] flex flex-col items-center gap-0.5 sm:gap-1 border w-20 sm:w-24 shadow-xl ${themeGlassClass}`}>
              <Zap size={16} className="text-green-400" />
              <div className="text-center">
                <span className={`text-sm sm:text-base font-black block leading-none ${themeTextColor}`}>88%</span>
                <span className={`text-[7px] sm:text-[8px] font-bold uppercase tracking-widest opacity-40 ${themeTextColor}`}>Power</span>
              </div>
           </div>
         )}
      </div>

      {/* Refined Customization Island */}
      {isCustomizing && (
        <div className={`fixed bottom-4 sm:bottom-8 z-[100] w-[92%] sm:w-full max-w-2xl border rounded-[2rem] sm:rounded-[3rem] p-5 sm:p-8 animate-fade-in shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] ${themeGlassClass}`}>
           <div className="flex items-center justify-between mb-5 sm:mb-8">
              <div className="flex items-center gap-3">
                 <div className={`p-2 rounded-xl ${themeEditorIconBg}`}><Edit2 size={16} className={themeTextColor} /></div>
                 <div>
                    <h3 className={`text-base sm:text-xl font-black leading-none ${themeTextColor}`}>Editor</h3>
                    <p className={`text-[7px] sm:text-[8px] font-bold uppercase tracking-widest opacity-40 mt-1 ${themeTextColor}`}>System UI Rev</p>
                 </div>
              </div>
              <button 
                onClick={() => setIsCustomizing(false)} 
                className={`p-2 sm:p-3 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all ${isDark ? 'bg-white text-black' : 'bg-slate-900 text-white'}`}
              >
                <Check size={20} />
              </button>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 overflow-y-auto max-h-[60vh] custom-scrollbar">
              <div className="space-y-5 sm:space-y-8">
                 <div>
                    <label className={`text-[8px] sm:text-[9px] font-black uppercase tracking-widest opacity-50 mb-2 sm:mb-3 block ${themeTextColor}`}>Typography & Style</label>
                    <div className="grid grid-cols-5 gap-2">
                       {fonts.map(f => (
                         <button 
                            key={f} 
                            onClick={() => updateLS({ clockFont: f })} 
                            className={`w-full aspect-square rounded-lg sm:rounded-xl flex flex-col items-center justify-center transition-all ${ls.clockFont === f ? 'bg-blue-600 text-white shadow-md scale-105' : isDark ? 'bg-white/5 text-white border-white/5 hover:bg-white/10' : 'bg-black/5 text-slate-800 border-black/5 hover:bg-black/10'}`}
                         >
                            <span className={`${getFontClass(f)} text-[14px]`}>12</span>
                            <span className="text-[6px] font-black uppercase tracking-tighter opacity-40 mt-1">{f}</span>
                         </button>
                       ))}
                    </div>
                    <div className="flex gap-2 mt-3">
                       {['standard', 'roman', 'arabic'].map(t => (
                         <button key={t} onClick={() => updateLS({ clockType: t })} className={`flex-1 h-8 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center transition-all text-[7px] sm:text-[8px] font-black tracking-widest ${ls.clockType === t ? 'bg-blue-600 text-white shadow-md' : isDark ? 'bg-white/5 text-white border-white/5' : 'bg-black/5 text-slate-800 border-black/5 hover:bg-black/10'}`}>{t.toUpperCase()}</button>
                       ))}
                    </div>
                 </div>
                 
                 <div>
                    <label className={`text-[8px] sm:text-[9px] font-black uppercase tracking-widest opacity-50 mb-2 sm:mb-3 block ${themeTextColor}`}>Widgets</label>
                    <div className="flex gap-2">
                       <button onClick={() => toggleWidget('weather')} className={`flex-1 h-9 rounded-xl flex items-center justify-center gap-2 border transition-all ${ls.widgets.includes('weather') ? 'bg-blue-600 text-white border-blue-500' : isDark ? 'bg-white/5 text-white border-white/5' : 'bg-black/5 text-slate-800 border-black/5'}`}>
                          <CloudSun size={14} />
                          <span className="text-[8px] font-black uppercase">Weather</span>
                       </button>
                       <button onClick={() => toggleWidget('battery')} className={`flex-1 h-9 rounded-xl flex items-center justify-center gap-2 border transition-all ${ls.widgets.includes('battery') ? 'bg-blue-600 text-white border-blue-500' : isDark ? 'bg-white/5 text-white border-white/5' : 'bg-black/5 text-slate-800 border-black/5'}`}>
                          <Zap size={14} />
                          <span className="text-[8px] font-black uppercase">Battery</span>
                       </button>
                    </div>
                 </div>
              </div>

              <div className="space-y-5 sm:space-y-8">
                 <div>
                    <label className={`text-[8px] sm:text-[9px] font-black uppercase tracking-widest opacity-50 mb-2 sm:mb-3 block ${themeTextColor}`}>Message & Position</label>
                    <div className="relative">
                       <MessageSquare size={12} className={`absolute left-4 top-1/2 -translate-y-1/2 opacity-40 ${themeTextColor}`} />
                       <input 
                         type="text" 
                         value={ls.message} 
                         onChange={e => updateLS({ message: e.target.value })} 
                         className={`w-full rounded-lg sm:rounded-xl pl-10 pr-4 py-2 sm:py-3 text-[10px] sm:text-xs outline-none transition-all border ${themeInputClass} ${isDark ? 'border-white/5 focus:bg-white/15' : 'border-black/5 focus:bg-black/10'}`} 
                         placeholder="Custom text..." 
                       />
                    </div>
                    <div className="space-y-3 mt-4 sm:mt-5">
                       <div className="flex items-center gap-3">
                          <span className={`text-[8px] font-black opacity-30 w-3 ${themeTextColor}`}>X</span>
                          <input type="range" min="10" max="90" value={ls.clockPos.x} onChange={e => updateLS({ clockPos: { ...ls.clockPos, x: parseInt(e.target.value) }})} className="w-full h-1 bg-current opacity-20 rounded-full appearance-none accent-blue-600" />
                       </div>
                       <div className="flex items-center gap-3">
                          <span className={`text-[8px] font-black opacity-30 w-3 ${themeTextColor}`}>Y</span>
                          <input type="range" min="10" max="45" value={ls.clockPos.y} onChange={e => updateLS({ clockPos: { ...ls.clockPos, y: parseInt(e.target.value) }})} className="w-full h-1 bg-current opacity-20 rounded-full appearance-none accent-blue-600" />
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}

      <style>{`
        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-12px); } 75% { transform: translateX(12px); } }
        .animate-shake { animation: shake 0.3s cubic-bezier(.36,.07,.19,.97) both; }
        
        input[type=range]::-webkit-slider-thumb { 
          -webkit-appearance: none; 
          height: 12px; 
          width: 12px; 
          border-radius: 50%; 
          background: #2563eb; 
          cursor: pointer; 
          box-shadow: 0 0 5px rgba(0,0,0,0.1); 
          border: 1.5px solid white;
        }

        @media (max-width: 640px) {
          input[type=range]::-webkit-slider-thumb {
            height: 16px;
            width: 16px;
          }
        }
      `}</style>
    </div>
  );
};

export default LockScreen;
