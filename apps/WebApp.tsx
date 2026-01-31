
import React, { useState, useEffect, useRef } from 'react';
import { Notification } from '../types';
import { AlertCircle, ExternalLink, RefreshCw } from 'lucide-react';

interface WebAppProps {
  id: string;
  name: string;
  url: string;
  theme: 'light' | 'dark';
  notify: (n: Omit<Notification, 'id' | 'timestamp'>) => void;
}

const WebApp: React.FC<WebAppProps> = ({ id, name, url, theme, notify }) => {
  const [loading, setLoading] = useState(true);
  const [isBlocked, setIsBlocked] = useState(false);
  const loadingRef = useRef(true);
  const watchdogTimer = useRef<number | null>(null);

  useEffect(() => {
    setLoading(true);
    setIsBlocked(false);
    loadingRef.current = true;
    
    // Watchdog: Detection for websites that block iframes
    if (watchdogTimer.current) window.clearTimeout(watchdogTimer.current);
    
    watchdogTimer.current = window.setTimeout(() => {
      if (loadingRef.current) {
        setIsBlocked(true);
        setLoading(false);
        if (notify) {
          notify({
            appId: id,
            appName: name,
            title: 'Connection Restricted',
            message: `${name} is preventing itself from being viewed inside the app window. Click to open it in a new tab.`,
            type: 'warning',
            actionUrl: url
          });
        }
      }
    }, 5000);

    return () => {
      if (watchdogTimer.current) window.clearTimeout(watchdogTimer.current);
    };
  }, [url, id, name, notify]);

  const handleLoad = () => {
    loadingRef.current = false;
    setLoading(false);
    if (watchdogTimer.current) window.clearTimeout(watchdogTimer.current);
  };

  const openExternally = () => {
    window.open(url, '_blank');
  };

  return (
    <div className={`h-full w-full relative transition-colors duration-500 ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-white'}`}>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center z-10 bg-inherit backdrop-blur-md">
           <div className="flex flex-col items-center gap-5">
              <div className="w-10 h-10 border-[3px] border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
              <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30 animate-pulse">Establishing Secure Link...</p>
           </div>
        </div>
      )}

      {isBlocked && (
        <div className={`absolute inset-0 z-50 flex flex-col items-center justify-center p-6 sm:p-12 text-center animate-fade-in ${theme === 'dark' ? 'bg-[#0a0a0a] text-white' : 'bg-[#f5f5f7] text-black'}`}>
            <div className={`w-16 h-16 sm:w-24 sm:h-24 rounded-[1.5rem] sm:rounded-[2rem] shadow-xl flex items-center justify-center mb-6 sm:mb-8 border ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-black/5'}`}>
              <AlertCircle size={40} className="text-orange-500" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tighter mb-4">Security Guard</h2>
            <p className="max-w-md opacity-60 text-sm sm:text-[15px] leading-relaxed mb-8 sm:mb-10">
              {name} has a strict security policy that prevents it from being embedded.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
              <button onClick={openExternally} className="px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 text-white rounded-2xl font-black text-[11px] sm:text-[12px] uppercase tracking-widest shadow-xl shadow-blue-500/30 hover:brightness-110 transition-all flex items-center justify-center gap-2">
                <ExternalLink size={16} /> Open Externally
              </button>
              <button onClick={() => setIsBlocked(false)} className={`px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-black text-[11px] sm:text-[12px] uppercase tracking-widest transition-all ${theme === 'dark' ? 'bg-white/5 hover:bg-white/10' : 'bg-black/5 hover:bg-black/10'}`}>
                Try Anyway
              </button>
            </div>
        </div>
      )}

      <iframe 
        src={url} 
        className={`w-full h-full border-none transition-opacity duration-700 ${isBlocked ? 'opacity-0' : 'opacity-100'}`} 
        onLoad={handleLoad}
        sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
        title={name}
      />
    </div>
  );
};

export default WebApp;
