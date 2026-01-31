
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { UserProfile, SystemSettings, WindowState, AppConfig, TilingState, Notification as NotificationType } from '../types';
import { SYSTEM_APPS, STORE_APPS, getAppIcon } from '../constants';
import TopBar from './TopBar';
import Dock from './Dock';
import Window from './Window';
import AppLibrary from './AppLibrary';
import NotificationBubble from './NotificationBubble';
import Finder from '../apps/Finder';
import AppStore from '../apps/AppStore';
import SettingsApp from '../apps/SettingsApp';
import Calculator from '../apps/Calculator';
import Calendar from '../apps/Calendar';
import AboutApp from '../apps/AboutApp';
import MediaPlayer from '../apps/MediaPlayer';
import Safari from '../apps/Safari';
import MailApp from '../apps/MailApp';
import RemindersApp from '../apps/RemindersApp';
import NotesApp from '../apps/NotesApp';
import ContactsApp from '../apps/ContactsApp';
import MessagesApp from '../apps/MessagesApp';
import FaceTimeApp from '../apps/FaceTimeApp';
import StickiesApp from '../apps/StickiesApp';
import FreeformApp from '../apps/FreeformApp';
import PhotosApp from '../apps/PhotosApp';
import PhotoBoothApp from '../apps/PhotoBoothApp';
import VoiceMemosApp from '../apps/VoiceMemosApp';
import MediaApps from '../apps/MediaApps';
import TerminalApp from '../apps/TerminalApp';
import ActivityMonitor from '../apps/ActivityMonitor';
import DiskUtility from '../apps/DiskUtility';
import KeychainAccess from '../apps/KeychainAccess';
import FontBook from '../apps/FontBook';
import WebApp from '../apps/WebApp';

import { Lock, X, Shield } from 'lucide-react';

interface DesktopProps {
  user: UserProfile;
  settings: SystemSettings;
  setSettings: (s: SystemSettings) => void;
  onUpdateUser: (u: UserProfile) => void;
  onLogout: () => void;
  onLock: () => void;
  installedApps: AppConfig[];
  onInstallApp: (id: string) => void;
  onUninstallApp: (id: string) => void;
  pinnedAppIds: string[];
  onTogglePin: (id: string) => void;
}

const Desktop: React.FC<DesktopProps> = ({ user, settings, setSettings, onUpdateUser, onLogout, onLock, installedApps, onInstallApp, onUninstallApp, pinnedAppIds, onTogglePin }) => {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [showAppLibrary, setShowAppLibrary] = useState(false);
  const [focusedWindowId, setFocusedWindowId] = useState<string | null>(null);
  const [showControls, setShowControls] = useState(false);
  const [notifications, setNotifications] = useState<NotificationType[]>([]);
  const [bouncingAppId, setBouncingAppId] = useState<string | null>(null);
  
  const [isImmersive, setIsImmersive] = useState(false);
  const [showImmersiveToast, setShowImmersiveToast] = useState(false);
  const [isMouseAtTop, setIsMouseAtTop] = useState(false);
  const [dockForceShow, setDockForceShow] = useState(false);
  const desktopRef = useRef<HTMLDivElement>(null);

  const effectiveTheme: 'light' | 'dark' = useMemo(() => {
    if (settings.theme === 'auto') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return settings.theme;
  }, [settings.theme]);

  const notify = useCallback((n: Omit<NotificationType, 'id' | 'timestamp'>) => {
    const newNotification: NotificationType = {
      ...n,
      id: Math.random().toString(36).substring(2, 11),
      timestamp: Date.now()
    };
    setNotifications(prev => [...prev, newNotification]);
  }, []);

  const dismissNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const isFullscreenMode = useMemo(() => 
    windows.some(w => !w.isMinimized && (w.tilingState === 'full' || w.isMaximized)), 
  [windows]);

  const toggleMinimize = (id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: !w.isMinimized } : w));
    if (focusedWindowId === id) setFocusedWindowId(null);
  };

  const handleTile = (id: string, state: TilingState) => {
    setWindows(prev => prev.map(w => w.id === id ? { 
      ...w, 
      tilingState: state, 
      isMaximized: state === 'full'
    } : w));
  };

  const openApp = useCallback((app: AppConfig) => {
    if (app.url && settings.openInNewTab) {
      window.open(app.url, '_blank');
      return;
    }

    const existing = windows.find(w => w.appId === app.id);
    if (existing) {
      if (existing.isMinimized) toggleMinimize(existing.id);
      setFocusedWindowId(existing.id);
      setShowAppLibrary(false);
      return;
    }

    // Start launch bounce
    setBouncingAppId(app.id);
    
    // Simulate loading/launching delay
    setTimeout(() => {
      const newWindow: WindowState = {
        id: Math.random().toString(36).substr(2, 9),
        appId: app.id,
        zIndex: windows.length + 1,
        isMinimized: false,
        isMaximized: false,
        tilingState: 'none',
        title: app.name,
        initialWidth: app.defaultWidth,
        initialHeight: app.defaultHeight
      };
      setWindows(prev => [...prev, newWindow]);
      setFocusedWindowId(newWindow.id);
      setBouncingAppId(null);
    }, 800);

    setShowAppLibrary(false);
  }, [windows, settings.openInNewTab]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      const isNowFull = !!document.fullscreenElement;
      setIsImmersive(isNowFull);
    };

    const handleGlobalMouseMove = (e: MouseEvent) => {
      const topThreshold = 10;
      const bottomTriggerThreshold = 4; // Absolute bottom trigger
      const bottomExitThreshold = 140; // Hide when mouse moves far enough back into app

      setIsMouseAtTop(e.clientY <= topThreshold);
      
      if (e.clientY >= window.innerHeight - bottomTriggerThreshold) {
          setDockForceShow(true);
      } else if (e.clientY < window.innerHeight - bottomExitThreshold) {
          setDockForceShow(false);
      }
    };

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // 1. Terminal Shortcut (Ctrl + Shift + T)
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 't') {
        e.preventDefault();
        const terminal = SYSTEM_APPS.find(a => a.id === 'terminal');
        if (terminal) openApp(terminal);
      }
      
      // 2. Force Close Focused Window (Ctrl + Shift + 4)
      if (e.ctrlKey && e.shiftKey && e.key === '4') {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent('close-focused-window'));
      }
      
      // 3. Finder Shortcut (Ctrl + Shift + F or Ctrl + Shift + Space)
      if ((e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'f') || (e.ctrlKey && e.shiftKey && e.code === 'Space')) {
        e.preventDefault();
        const finder = SYSTEM_APPS.find(a => a.id === 'finder');
        if (finder) openApp(finder);
      }
      
      // 4. Lock Screen Shortcut (Ctrl + M)
      if (e.ctrlKey && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        onLock();
      }

      // Existing shortcuts
      if (e.ctrlKey && e.key === '`') {
        e.preventDefault();
        toggleImmersiveMode();
      }
      if (e.ctrlKey && e.altKey && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        onLock();
      }
    };

    window.addEventListener('mousemove', handleGlobalMouseMove);
    window.addEventListener('keydown', handleGlobalKeyDown);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    
    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      window.removeEventListener('keydown', handleGlobalKeyDown);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [onLock, openApp]);

  const toggleImmersiveMode = async () => {
    try {
      if (!document.fullscreenElement) {
        if (desktopRef.current) await desktopRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) { console.warn(err); }
  };

  const renderAppContent = (windowId: string, appId: string) => {
    const props = { theme: effectiveTheme, user };
    const appConfig = [...SYSTEM_APPS, ...STORE_APPS].find(a => a.id === appId);

    switch(appId) {
      case 'finder': return <Finder {...props} />;
      case 'safari': return <Safari theme={effectiveTheme} notify={notify} />;
      case 'messages': return <MessagesApp {...props} />;
      case 'facetime': return <FaceTimeApp {...props} />;
      case 'mail': return <MailApp theme={effectiveTheme} />;
      case 'photos': return <PhotosApp {...props} />;
      case 'calendar': return <Calendar theme={effectiveTheme} />;
      case 'contacts': return <ContactsApp theme={effectiveTheme} />;
      case 'notes': return <NotesApp theme={effectiveTheme} />;
      case 'reminders': return <RemindersApp theme={effectiveTheme} />;
      case 'stickies': return <StickiesApp theme={effectiveTheme} />;
      case 'freeform': return <FreeformApp theme={effectiveTheme} />;
      case 'appstore': return <AppStore installedIds={installedApps.map(a => a.id)} onInstall={onInstallApp} onUninstall={onUninstallApp} theme={effectiveTheme} />;
      case 'settings': return <SettingsApp settings={settings} setSettings={setSettings} onUpdateUser={onUpdateUser} onLogout={onLogout} {...props} />;
      case 'calculator': return <Calculator theme={effectiveTheme} />;
      case 'about': return <AboutApp theme={effectiveTheme} />;
      case 'terminal': return <TerminalApp {...props} onOpenApp={openApp} onClose={() => setWindows(prev => prev.filter(w => w.id !== windowId))} onLogout={onLogout} />;
      case 'activity_monitor': return <ActivityMonitor {...props} />;
      case 'disk_utility': return <DiskUtility {...props} />;
      case 'keychain': return <KeychainAccess {...props} />;
      case 'fontbook': return <FontBook {...props} />;
      default: 
        if (appConfig?.url) {
            return <WebApp id={appConfig.id} name={appConfig.name} url={appConfig.url} theme={effectiveTheme} notify={notify} />;
        }
        return null;
    }
  };

  const dockApps = useMemo(() => installedApps.filter(app => pinnedAppIds.includes(app.id)), [installedApps, pinnedAppIds]);
  const activeApp = useMemo(() => {
    const activeWindow = windows.find(w => w.id === focusedWindowId);
    if (!activeWindow) return SYSTEM_APPS.find(a => a.id === 'finder');
    return [...SYSTEM_APPS, ...STORE_APPS].find(a => a.id === activeWindow.appId);
  }, [windows, focusedWindowId]);

  return (
    <div 
      ref={desktopRef}
      onContextMenu={(e) => e.preventDefault()}
      className="relative h-screen w-screen bg-cover bg-center overflow-hidden animate-desktop-entrance cursor-default select-none" 
      style={{ backgroundImage: `url(${settings.wallpaper})` }}
    >
      {/* Night Shift Overlay */}
      <div 
        className="absolute inset-0 bg-orange-400/15 pointer-events-none z-[8999] transition-opacity duration-500 mix-blend-multiply" 
        style={{ opacity: settings.nightLight ? 1 : 0 }} 
      />

      {/* Brightness Overlay */}
      <div 
        className="absolute inset-0 bg-black pointer-events-none z-[9000] transition-opacity duration-300" 
        style={{ opacity: Math.max(0, (100 - settings.brightness) / 100) }} 
      />
      
      <TopBar 
        settings={settings} setSettings={setSettings} user={user} onLock={onLock} onLogout={onLogout} onOpenApp={openApp} 
        activeApp={activeApp} 
        isDimmed={isFullscreenMode} 
        forceShow={isMouseAtTop}
        showControls={showControls} setShowControls={setShowControls}
      />

      <div className="fixed top-12 right-4 z-[9999] flex flex-col gap-3 pointer-events-none">
         {notifications.map((n, idx) => (
           <NotificationBubble key={n.id} notification={n} onDismiss={() => dismissNotification(n.id)} theme={effectiveTheme} index={idx} />
         ))}
      </div>

      <div className={`absolute inset-0 overflow-hidden transition-all duration-500 ${isFullscreenMode ? 'pt-0' : 'pt-8'}`}>
        {windows.map(win => {
          const appConfig = [...SYSTEM_APPS, ...STORE_APPS].find(a => a.id === win.appId);
          return (
            <Window 
              key={win.id} id={win.id} title={win.title} 
              isFocused={focusedWindowId === win.id} 
              isMaximized={win.isMaximized} isMinimized={win.isMinimized} tilingState={win.tilingState}
              theme={effectiveTheme} settings={settings}
              onFocus={() => setFocusedWindowId(win.id)} 
              onClose={() => setWindows(prev => prev.filter(w => w.id !== win.id))} 
              onMinimize={() => toggleMinimize(win.id)} 
              onMaximize={() => handleTile(win.id, win.isMaximized ? 'none' : 'full')} 
              onTile={(state) => handleTile(win.id, state)}
              onOpenExternal={appConfig?.url ? () => window.open(appConfig.url, '_blank') : (appConfig?.id === 'safari' ? () => window.open('https://google.com', '_blank') : undefined)}
            >
              {renderAppContent(win.id, win.appId)}
            </Window>
          );
        })}
      </div>

      <AppLibrary 
        isOpen={showAppLibrary} onClose={() => setShowAppLibrary(false)} onLaunch={openApp} 
        installedApps={installedApps} onUninstall={onUninstallApp} pinnedAppIds={pinnedAppIds} onTogglePin={onTogglePin} 
        theme={effectiveTheme} settings={settings} 
      />
      
      <Dock 
        apps={dockApps} 
        minimizedWindows={windows.filter(w => w.isMinimized).map(w => {
           const app = [...SYSTEM_APPS, ...STORE_APPS].find(a => a.id === w.appId);
           return { id: w.id, name: w.title, appId: w.appId, iconUrl: getAppIcon(app, effectiveTheme), visualScale: app?.visualScale };
        })} 
        onLaunch={openApp} 
        onRestoreMinimized={toggleMinimize} 
        onOpenLibrary={() => setShowAppLibrary(prev => !prev)} 
        activeAppId={windows.find(w => w.id === focusedWindowId)?.appId || null} 
        theme={effectiveTheme} 
        settings={settings} 
        isHidden={isFullscreenMode && !dockForceShow}
        bouncingAppId={bouncingAppId}
      />
    </div>
  );
};

export default Desktop;
