
import React, { useState, useEffect, useMemo } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import Desktop from './components/Desktop';
import LockScreen from './components/LockScreen';
import BootScreen from './components/BootScreen';
import { UserProfile, SystemSettings, AppConfig, FocusMode, Theme } from './types';
import { WALLPAPERS, SYSTEM_APPS, STORE_APPS } from './constants';

const DEFAULT_FOCUS_MODES: FocusMode[] = [
  { id: 'do_not_disturb', name: 'Do Not Disturb', icon: 'Moon', color: 'bg-purple-600', isActive: false },
  { id: 'gaming', name: 'Gaming', icon: 'Gamepad2', color: 'bg-indigo-600', isActive: false },
  { id: 'work', name: 'Work', icon: 'Briefcase', color: 'bg-orange-500', isActive: false },
  { id: 'sleep', name: 'Sleep', icon: 'Bed', color: 'bg-blue-600', isActive: false },
  { id: 'study', name: 'Study', icon: 'BookOpen', color: 'bg-green-600', isActive: false },
];

const APP_VERSION = "v3_release_3_0";

const App: React.FC = () => {
  const [isBooting, setIsBooting] = useState<boolean>(true);
  const [isSetup, setIsSetup] = useState<boolean>(true);
  const [user, setUser] = useState<UserProfile>({
    username: 'Seb',
    email: '',
    role: 'Administrator',
    isLoggedIn: false,
    isLocked: true,
    password: '',
    avatarUrl: 'https://i.imgur.com/JGK5k1P.png'
  });
  
  const [settings, setSettings] = useState<SystemSettings>({
    uiScale: 1,
    theme: 'light', 
    wallpaper: WALLPAPERS[0],
    brightness: 100,
    volume: 80,
    dnd: false,
    nightLight: false,
    openInNewTab: false,
    autoPinApps: false,
    dockScale: 0.95,
    dockIconSize: 58,
    dockMagnifier: true,
    dockMagnificationScale: 1.6,
    dockClickBounce: true,
    libraryIconSize: 1,
    geminiEnabled: true,
    activeFocusId: null,
    focusModes: DEFAULT_FOCUS_MODES,
    windowTilingEnabled: true,
    dragToTileEnabled: true,
    reduceMotion: false,
    lockScreen: {
      clockFont: 'inter',
      clockType: 'standard',
      clockPos: { x: 50, y: 18 }, 
      message: 'Design is not just what it looks like.',
      widgets: ['weather', 'battery']
    }
  });

  const [installedAppIds, setInstalledAppIds] = useState<string[]>(SYSTEM_APPS.map(a => a.id));
  const [pinnedAppIds, setPinnedAppIds] = useState<string[]>([
    'finder', 'safari', 'jumpinto', 'messages', 'mail', 'photos', 'facetime', 
    'calendar', 'contacts', 'notes', 'reminders', 'preview', 'appstore', 'settings'
  ]);

  const effectiveTheme = useMemo(() => {
    if (settings.theme === 'auto') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return settings.theme;
  }, [settings.theme]);

  useEffect(() => {
    const savedUser = localStorage.getItem(`webos_user_${APP_VERSION}`);
    if (savedUser) {
      setUser({ ...JSON.parse(savedUser), isLocked: true });
      setIsSetup(false);
    }
    
    const savedSettings = localStorage.getItem(`webos_settings_${APP_VERSION}`);
    if (savedSettings) {
      setSettings(prev => ({ ...prev, ...JSON.parse(savedSettings) }));
    }

    const savedApps = localStorage.getItem(`webos_installed_apps_${APP_VERSION}`);
    if (savedApps) {
      setInstalledAppIds(JSON.parse(savedApps));
    }

    const savedPins = localStorage.getItem(`webos_pinned_apps_${APP_VERSION}`);
    if (savedPins) {
      setPinnedAppIds(JSON.parse(savedPins));
    }
  }, []);

  // Save Settings
  useEffect(() => {
    localStorage.setItem(`webos_settings_${APP_VERSION}`, JSON.stringify(settings));
  }, [settings]);

  // Save Installed Apps
  useEffect(() => {
    localStorage.setItem(`webos_installed_apps_${APP_VERSION}`, JSON.stringify(installedAppIds));
  }, [installedAppIds]);

  // Save Pinned Apps
  useEffect(() => {
    localStorage.setItem(`webos_pinned_apps_${APP_VERSION}`, JSON.stringify(pinnedAppIds));
  }, [pinnedAppIds]);

  const handleSetupComplete = (newUser: UserProfile, settingsUpdate: Partial<SystemSettings>) => {
    const finalUser = { ...newUser, isLocked: true };
    setUser(finalUser);
    setSettings(prev => ({ ...prev, ...settingsUpdate }));
    
    localStorage.setItem(`webos_user_${APP_VERSION}`, JSON.stringify(finalUser));
    localStorage.setItem(`webos_settings_${APP_VERSION}`, JSON.stringify({ ...settings, ...settingsUpdate }));
    setIsSetup(false);
  };

  const handleUpdateUser = (updatedUser: UserProfile) => {
    setUser(updatedUser);
    localStorage.setItem(`webos_user_${APP_VERSION}`, JSON.stringify(updatedUser));
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.reload();
  };

  const getInstalledApps = (): AppConfig[] => {
    const allApps = [...SYSTEM_APPS, ...STORE_APPS];
    return allApps.filter(app => installedAppIds.includes(app.id));
  };

  if (isBooting) {
    return <BootScreen onComplete={() => setIsBooting(false)} />;
  }

  return (
    <div className={`h-screen w-screen overflow-hidden transition-all duration-300 scalable-ui ${effectiveTheme === 'dark' ? 'dark bg-neutral-900' : 'bg-neutral-100'}`}>
      {isSetup ? (
        <WelcomeScreen onComplete={handleSetupComplete} />
      ) : user.isLocked ? (
        <LockScreen 
          user={user} 
          settings={settings}
          setSettings={setSettings}
          onUnlock={() => setUser(prev => ({ ...prev, isLocked: false }))} 
        />
      ) : (
        <Desktop 
          user={user} 
          settings={settings} 
          setSettings={setSettings} 
          onUpdateUser={handleUpdateUser}
          onLogout={handleLogout}
          onLock={() => setUser(prev => ({ ...prev, isLocked: true }))}
          installedApps={getInstalledApps()}
          onInstallApp={(id) => {
            setInstalledAppIds(prev => prev.includes(id) ? prev : [...prev, id]);
          }}
          onUninstallApp={(id) => {
            setInstalledAppIds(prev => prev.filter(x => x !== id));
            setPinnedAppIds(prev => prev.filter(x => x !== id));
          }}
          pinnedAppIds={pinnedAppIds}
          onTogglePin={(id) => {
            setPinnedAppIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
          }}
        />
      )}
    </div>
  );
};

export default App;