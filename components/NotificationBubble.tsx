
import React, { useEffect, useState } from 'react';
import { Notification, Theme } from '../types';
import { X, Clock, Smartphone, AlertCircle, ExternalLink } from 'lucide-react';
import { SYSTEM_APPS, STORE_APPS, getAppIcon } from '../constants';

interface NotificationProps {
  notification: Notification;
  onDismiss: () => void;
  theme: Theme;
  index: number;
}

const NotificationBubble: React.FC<NotificationProps> = ({ notification, onDismiss, theme, index }) => {
  const [isExiting, setIsExiting] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isHovered) handleDismiss();
    }, 8000);
    return () => clearTimeout(timer);
  }, [isHovered]);

  const handleDismiss = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setIsExiting(true);
    setTimeout(onDismiss, 450);
  };

  const handleAction = () => {
    if (notification.actionUrl) {
      window.open(notification.actionUrl, '_blank');
      handleDismiss();
    }
  };

  const app = [...SYSTEM_APPS, ...STORE_APPS].find(a => a.id === notification.appId);
  const iconUrl = notification.appId === 'system' 
    ? (theme === 'dark' ? 'https://i.imgur.com/kJ0EYP1.png' : 'https://i.imgur.com/vZiNUNt.png')
    : getAppIcon(app, theme);

  const isError = notification.type === 'error' || notification.type === 'time-sensitive';

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleAction}
      className={`
        pointer-events-auto w-[390px] rounded-[2.8rem] p-6 relative border overflow-hidden transition-all duration-500
        ${isExiting ? 'translate-x-[120%] opacity-0 scale-90 blur-2xl' : 'translate-x-0 opacity-100 rotate-0'}
        ${theme === 'dark' ? 'bg-[#0f0f0f]/30 border-white/15 text-white' : 'bg-white/40 border-white/60 text-gray-900'}
        ${notification.actionUrl ? 'cursor-pointer hover:scale-[1.02] active:scale-95' : 'cursor-default'}
        backdrop-blur-[60px] saturate-[180%]
        shadow-[
          0_50px_100px_-20px_rgba(0,0,0,0.5),
          inset_0_2px_4px_rgba(255,255,255,0.4),
          inset_0_-2px_4px_rgba(0,0,0,0.1),
          inset_-2px_0_4px_rgba(0,0,0,0.05)
        ]
      `}
      style={{ 
        animation: 'tahoe-notification-entrance 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        animationDelay: `${index * 80}ms`
      }}
    >
      {/* Liquid Accent Decoration */}
      <div className={`
        absolute top-0 left-0 w-1.5 h-full transition-all duration-500
        ${isError ? 'bg-orange-500 shadow-[0_0_25px_rgba(249,115,22,0.8)] animate-pulse' : 'bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.6)]'}
      `} />

      <div className="flex gap-6 items-start">
        {/* App Icon */}
        <div className="relative shrink-0">
          <div className={`
            w-14 h-14 rounded-[1.4rem] overflow-hidden shadow-[0_15px_30px_-5px_rgba(0,0,0,0.3)] border 
            ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white/60 border-black/5'} 
            flex items-center justify-center p-2.5
          `}>
            <img src={iconUrl} className="w-full h-full object-contain" alt="" />
          </div>
          <div className={`
            absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full border-2 flex items-center justify-center shadow-lg transition-transform 
            ${isHovered ? 'scale-110' : 'scale-100'} 
            ${theme === 'dark' ? 'bg-black border-white/10' : 'bg-white border-black/5'}
          `}>
             {isError ? <AlertCircle size={12} className="text-orange-500" /> : <Smartphone size={12} className="text-blue-500 opacity-60" />}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 pr-6">
          <div className="flex items-center justify-between mb-2">
             <span className={`text-[10px] font-black uppercase tracking-[0.4em] ${theme === 'dark' ? 'text-white/40' : 'text-black/30'}`}>{notification.appName}</span>
             <span className="text-[9px] font-bold opacity-30">now</span>
          </div>
          
          {notification.type === 'time-sensitive' && (
            <p className="text-[9px] font-black uppercase tracking-[0.25em] text-orange-500 mb-1.5 flex items-center gap-1.5">
               <span className="w-1.5 h-1.5 rounded-full bg-current animate-ping" /> Time Sensitive
            </p>
          )}

          <h3 className="text-[16px] font-black leading-tight tracking-tight mb-1">{notification.title}</h3>
          <p className={`text-[13px] font-medium leading-relaxed line-clamp-4 mb-3 ${theme === 'dark' ? 'text-white/60' : 'text-black/60'}`}>{notification.message}</p>
          
          {notification.actionUrl && (
            <div className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>
               <ExternalLink size={12} /> Open in Browser
            </div>
          )}
        </div>
      </div>

      {/* Close Button */}
      <button 
        onClick={handleDismiss}
        className={`
          absolute top-4 right-4 p-2 rounded-full transition-all duration-300
          ${theme === 'dark' ? 'bg-white/5 hover:bg-white/15 text-white/40 hover:text-white' : 'bg-black/5 hover:bg-black/10 text-black/30 hover:text-black'}
          ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-50 pointer-events-none'}
        `}
      >
        <X size={14} strokeWidth={3} />
      </button>

      <style>{`
        @keyframes tahoe-notification-entrance {
          from { 
            transform: translateX(120%) scale(0.8); 
            opacity: 0; 
            filter: blur(30px) brightness(1.5);
          }
          to { 
            transform: translateX(0) scale(1); 
            opacity: 1; 
            filter: blur(0) brightness(1);
          }
        }
      `}</style>
    </div>
  );
};

export default NotificationBubble;
