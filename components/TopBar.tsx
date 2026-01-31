
import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, SystemSettings, AppConfig, AppMenu } from '../types';
import { Wifi, Battery, Sliders } from 'lucide-react';
import { WebOSLogo, SYSTEM_APPS } from '../constants';
import ControlCenter from './ControlCenter';

interface TopBarProps {
  settings: SystemSettings;
  setSettings: (s: SystemSettings) => void;
  user: UserProfile;
  onLock: () => void;
  onLogout: () => void;
  onOpenApp: (app: AppConfig) => void;
  activeApp?: AppConfig;
  isDimmed?: boolean; 
  forceShow?: boolean;
  showControls: boolean;
  setShowControls: (val: boolean) => void;
}

const TopBar: React.FC<TopBarProps> = ({ 
  settings, setSettings, user, onLock, onLogout, onOpenApp, activeApp, isDimmed, forceShow,
  showControls, setShowControls
}) => {
  const [time, setTime] = useState(new Date());
  const [showAppleMenu, setShowAppleMenu] = useState(false);
  const [openMenuIndex, setOpenMenuIndex] = useState<number | null>(null);
  const [isEntering, setIsEntering] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    const entranceTimer = setTimeout(() => setIsEntering(false), 3000);
    return () => {
      clearInterval(timer);
      clearTimeout(entranceTimer);
    };
  }, []);

  const closeAll = () => {
    setShowControls(false);
    setShowAppleMenu(false);
    setOpenMenuIndex(null);
  };

  const currentApp = activeApp || SYSTEM_APPS.find(a => a.id === 'finder');
  
  const handleMenuItemClick = (item: any) => {
    if (item.action) {
      item.action();
    } else {
        const label = item.label.toLowerCase();
        if (label.includes('new window')) onOpenApp(currentApp!);
        if (label.includes('settings')) onOpenApp(SYSTEM_APPS.find(a => a.id === 'settings')!);
        if (label.includes('about')) onOpenApp(SYSTEM_APPS.find(a => a.id === 'about')!);
    }
    closeAll();
  };

  const appMenus: AppMenu[] = currentApp?.menus || [
    { title: 'File', items: [{label: 'New Window', shortcut: '⌘N'}, {label: 'Close Window', shortcut: '⌘W'}] },
    { title: 'Edit', items: [{label: 'Undo', shortcut: '⌘Z'}, {label: 'Redo', shortcut: '⇧⌘Z'}] },
    { title: 'View', items: [{label: 'Icons', shortcut: '⌘1'}, {label: 'List', shortcut: '⌘2'}] },
    { title: 'Go', items: [{label: 'Desktop', shortcut: '⇧⌘D'}, {label: 'Downloads', shortcut: '⌥⌘L'}] },
    { title: 'Window', items: [{label: 'Minimize', shortcut: '⌘M'}, {label: 'Zoom'}] },
    { title: 'Help', items: [{label: 'WebOS Help'}] }
  ];

  const DROPDOWN_BASE = `
    absolute top-9 left-0 rounded-[1.8rem] p-2 z-[9999] animate-menu-in border backdrop-blur-[100px] shadow-2xl
    ${settings.theme === 'dark' ? 'bg-black/60 border-white/10 text-white' : 'bg-white/70 border-white/40 text-black'}
  `;

  const isActuallyHidden = isDimmed && !forceShow && !showAppleMenu && openMenuIndex === null && !showControls;

  return (
    <>
      <div 
        className={`h-8 w-full flex items-center justify-between px-4 fixed top-0 left-0 z-[8000] text-[12px] font-bold backdrop-blur-3xl border-b transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
        ${isActuallyHidden ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'}
        ${settings.theme === 'dark' ? 'bg-black/30 text-white border-white/10' : 'bg-white/40 text-black border-black/10'}`}
      >
        <div className="flex items-center gap-1">
          <button 
            onClick={() => setShowAppleMenu(!showAppleMenu)} 
            className={`px-2 h-7 rounded-lg transition-all ${showAppleMenu ? 'bg-white/10' : 'hover:bg-white/5'} ${isEntering ? 'topbar-stagger' : ''}`}
            style={{ animationDelay: '100ms' }}
          >
            <WebOSLogo size={14} theme={settings.theme} />
          </button>
          
          <span 
            className={`font-black tracking-tight px-2 ${isEntering ? 'topbar-stagger' : ''}`}
            style={{ animationDelay: '200ms' }}
          >
            {currentApp?.name || 'WebOS'}
          </span>

          <div className="flex items-center gap-0.5 ml-2">
            {appMenus.map((menu, idx) => (
              <div key={idx} className="relative">
                <button 
                  onClick={() => setOpenMenuIndex(openMenuIndex === idx ? null : idx)}
                  className={`px-3 h-7 rounded-lg transition-all ${openMenuIndex === idx ? 'bg-white/10' : 'hover:bg-white/5'} ${isEntering ? 'topbar-stagger' : ''}`}
                  style={{ animationDelay: `${300 + (idx * 50)}ms` }}
                >
                  {menu.title}
                </button>
                {openMenuIndex === idx && (
                  <div className={`w-64 ${DROPDOWN_BASE} origin-top-left`}>
                    {menu.items.map((item, i) => (
                      <button 
                        key={i} 
                        onClick={() => handleMenuItemClick(item)} 
                        className="w-full text-left px-4 py-2.5 hover:bg-blue-600 hover:text-white rounded-xl text-[13px] font-bold flex justify-between items-center transition-all active:scale-95 animate-menu-item-stagger"
                        style={{ animationDelay: `${i * 30}ms` }}
                      >
                        {item.label}
                        {item.shortcut && <span className="opacity-40 text-[10px]">{item.shortcut}</span>}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className={`flex items-center gap-4 opacity-70 ${isEntering ? 'topbar-stagger' : ''}`} style={{ animationDelay: '800ms' }}>
            <Battery size={16} className="rotate-90" />
            <Wifi size={16} />
            <button 
              onClick={() => setShowControls(!showControls)} 
              className={`p-1 rounded-md transition-all ${showControls ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-white/10'}`}
            >
              <Sliders size={15} />
            </button>
          </div>
          <div 
            className={`font-bold flex items-center gap-2 ${isEntering ? 'topbar-stagger' : ''}`}
            style={{ animationDelay: '950ms' }}
          >
             <span className="opacity-50">{time.toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
             <span>{time.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span>
          </div>
        </div>

        {showAppleMenu && (
          <div className={`w-64 left-4 ${DROPDOWN_BASE} origin-top-left`}>
            {[
              { label: 'About This WebOS', action: () => onOpenApp(SYSTEM_APPS.find(a => a.id === 'about')!) },
              { separator: true },
              { label: 'System Settings...', action: () => onOpenApp(SYSTEM_APPS.find(a => a.id === 'settings')!) },
              { label: 'Lock Screen', action: onLock },
              { label: 'Restart Session...', action: onLogout, color: 'text-red-500 hover:bg-red-500' }
            ].map((item, i) => (
              item.separator ? (
                <div key={i} className="h-[1px] bg-white/10 my-1.5 animate-fade-in" style={{ animationDelay: `${i * 30}ms` }} />
              ) : (
                <button 
                  key={i} 
                  onClick={() => { item.action(); closeAll(); }} 
                  className={`w-full text-left px-4 py-2.5 hover:bg-blue-600 hover:text-white rounded-xl text-[13px] font-bold transition-all active:scale-95 animate-menu-item-stagger ${item.color || ''}`}
                  style={{ animationDelay: `${i * 30}ms` }}
                >
                  {item.label}
                </button>
              )
            ))}
          </div>
        )}

        {showControls && <ControlCenter settings={settings} setSettings={setSettings} onClose={() => setShowControls(false)} />}
      </div>

      {(showAppleMenu || openMenuIndex !== null || showControls) && (
        <div className="fixed inset-0 z-[7000] cursor-default" onClick={closeAll} />
      )}
    </>
  );
};

export default TopBar;
