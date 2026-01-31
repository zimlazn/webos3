
import React, { useState } from 'react';
import { SystemSettings, UserProfile, Theme, LockScreenSettings } from '../types';
import { WALLPAPERS, SYSTEM_APPS } from '../constants';
import { 
  Search, Wifi, Bluetooth, Settings, Accessibility, Palette, 
  ChevronRight, Lock, MessageSquare, Zap, Sun, Moon, 
  AppWindow, Monitor, Battery, ShieldCheck, CloudSun,
  Laptop, HardDrive, Info, Share2, MousePointer2, Volume2,
  ExternalLink
} from 'lucide-react';

interface SettingsProps {
  settings: SystemSettings;
  setSettings: (s: SystemSettings) => void;
  onUpdateUser: (u: UserProfile) => void;
  onLogout: () => void;
  theme: 'light' | 'dark';
  user: UserProfile;
}

const Toggle = ({ checked, onChange }: { checked: boolean, onChange: (v: boolean) => void }) => (
  <button 
    onClick={() => onChange(!checked)}
    className={`w-10 h-5 rounded-full relative transition-all duration-300 ${checked ? 'bg-blue-600' : 'bg-gray-400/30'}`}
  >
    <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300 ${checked ? 'left-[22px]' : 'left-0.5'}`} />
  </button>
);

const Group = ({ children, title, theme }: { children?: React.ReactNode, title?: string, theme: 'light' | 'dark' }) => (
  <div className="mb-6 animate-fade-in">
    {title && <h4 className={`px-1 mb-2 text-[10px] font-black uppercase tracking-widest opacity-30 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{title}</h4>}
    <div className={`rounded-2xl border shadow-sm overflow-hidden ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white/80 border-black/5'}`}>
      <div className={`divide-y ${theme === 'dark' ? 'divide-white/5' : 'divide-black/5'}`}>
        {children}
      </div>
    </div>
  </div>
);

const Row = ({ label, icon, subLabel, rightElement, onClick, theme }: any) => (
  <div 
    className={`w-full flex items-center justify-between px-5 py-3.5 ${onClick ? 'cursor-pointer hover:bg-black/5' : ''}`}
    onClick={onClick}
  >
    <div className="flex items-center gap-3">
      {icon && <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${theme === 'dark' ? 'bg-white/10' : 'bg-black/5'}`}>{icon}</div>}
      <div className="text-left">
        <p className="text-[13px] font-bold tracking-tight">{label}</p>
        {subLabel && <p className="text-[10px] opacity-40 font-medium">{subLabel}</p>}
      </div>
    </div>
    {rightElement}
  </div>
);

const SettingsApp: React.FC<SettingsProps> = ({ settings, setSettings, onUpdateUser, onLogout, theme, user }) => {
  const [activeTab, setActiveTab] = useState('general');
  const [search, setSearch] = useState('');

  const avatarUrl = user?.avatarUrl || 'https://i.imgur.com/JGK5k1P.png';
  const displayName = user?.fullName || user?.username || 'Guest User';

  const sidebarCategories = [
    { id: 'wifi', name: 'Wi-Fi', icon: <Wifi size={14} className="text-white" />, iconBg: 'bg-blue-500' },
    { id: 'bluetooth', name: 'Bluetooth', icon: <Bluetooth size={14} className="text-white" />, iconBg: 'bg-blue-600' },
    { id: 'battery', name: 'Battery', icon: <Zap size={14} className="text-white" />, iconBg: 'bg-green-500' },
    { separator: true },
    { id: 'general', name: 'General', icon: <Settings size={14} className="text-white" />, iconBg: 'bg-gray-500' },
    { id: 'accessibility', name: 'Accessibility', icon: <Accessibility size={14} className="text-white" />, iconBg: 'bg-blue-600' },
    { id: 'appearance', name: 'Appearance', icon: <Palette size={14} className="text-white" />, iconBg: 'bg-indigo-500' },
    { id: 'lockscreen', name: 'Lock Screen', icon: <Lock size={14} className="text-white" />, iconBg: 'bg-blue-500' },
    { id: 'desktop', name: 'Desktop & Dock', icon: <AppWindow size={14} className="text-white" />, iconBg: 'bg-gray-700' },
    { id: 'displays', name: 'Displays', icon: <Sun size={14} className="text-white" />, iconBg: 'bg-blue-400' },
  ];

  const updateLS = (update: Partial<LockScreenSettings>) => {
    setSettings({ ...settings, lockScreen: { ...settings.lockScreen, ...update } });
  };

  const getFontClass = (fontName: string) => {
    switch(fontName) {
      case 'serif': return 'font-serif-mac';
      case 'mono': return 'font-mono-mac';
      case 'rounded': return 'font-rounded-mac';
      case 'display': return 'font-sans-mac font-black';
      case 'thin': return 'font-sans-mac font-thin';
      case 'stencil': return 'font-stencil-mac';
      default: return 'font-sans-mac font-bold';
    }
  };

  const ls = settings.lockScreen;
  const fonts = ['inter', 'serif', 'mono', 'rounded', 'display', 'thin', 'condensed', 'italic', 'stencil'];

  return (
    <div className={`h-full flex overflow-hidden ${theme === 'dark' ? 'bg-[#1e1e1e] text-white' : 'bg-[#efeff4] text-black'}`}>
      <div className={`w-64 h-full border-r p-3 shrink-0 ${theme === 'dark' ? 'bg-black/20 border-white/5' : 'bg-black/5 border-black/5'}`}>
        <button 
          onClick={() => setActiveTab('account')}
          className={`w-full flex items-center gap-3 p-2 rounded-xl mb-4 transition-all ${activeTab === 'account' ? 'bg-blue-600 text-white' : 'hover:bg-black/5'}`}
        >
          <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20 shrink-0">
             <img src={avatarUrl} className="w-full h-full object-cover" alt="" />
          </div>
          <div className="text-left min-w-0">
             <p className="text-[13px] font-black truncate">{displayName}</p>
             <p className={`text-[10px] font-bold uppercase tracking-widest truncate ${activeTab === 'account' ? 'text-white/60' : 'opacity-40'}`}>WebOS Account</p>
          </div>
        </button>

        <div className="mb-6 px-1">
           <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-black/5'}`}>
              <Search size={14} className="opacity-40" />
              <input type="text" placeholder="Search" className="bg-transparent outline-none text-[13px] w-full" value={search} onChange={e => setSearch(e.target.value)} />
           </div>
        </div>
        <div className="space-y-0.5 overflow-y-auto max-h-[calc(100%-160px)] no-scrollbar">
          {sidebarCategories.map((cat, idx) => (
            cat.separator ? <div key={idx} className="h-[1px] mx-2 my-2 bg-current opacity-10" /> : (
              <button key={cat.id} onClick={() => setActiveTab(cat.id!)} className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[13px] font-bold transition-all ${activeTab === cat.id ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-black/5 opacity-80'}`}>
                <div className={`w-6 h-6 rounded-md ${cat.iconBg} flex items-center justify-center shadow-sm`}>{cat.icon}</div>
                {cat.name}
              </button>
            )
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-10">
        <div className="max-w-2xl mx-auto pb-20">
          {activeTab === 'account' && (
            <div className="animate-fade-in">
              <div className="flex flex-col items-center mb-12">
                 <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl mb-6 scale-110">
                    <img src={avatarUrl} className="w-full h-full object-cover" alt="" />
                 </div>
                 <h1 className="text-3xl font-black tracking-tighter">{displayName}</h1>
                 <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40 mt-1">{user?.email || 'No email set'}</p>
                 <div className={`mt-6 px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-2 shadow-sm ${user?.role === 'damn bypasser' ? 'bg-red-500 text-white animate-pulse' : 'bg-blue-600 text-white'}`}>
                    <ShieldCheck size={12} /> {user?.role || 'User'}
                 </div>
              </div>
              <Group theme={theme} title="Profile Information">
                <Row theme={theme} label="Full Name" rightElement={<span className="text-[12px] font-bold opacity-40">{user?.fullName}</span>} />
                <Row theme={theme} label="Username" rightElement={<span className="text-[12px] font-bold opacity-40">{user?.username}</span>} />
                <Row theme={theme} label="Primary Email" rightElement={<span className="text-[12px] font-bold opacity-40">{user?.email}</span>} />
                <Row theme={theme} label="Role" rightElement={<span className={`text-[12px] font-black uppercase tracking-widest ${user?.role === 'damn bypasser' ? 'text-red-500' : 'text-blue-500'}`}>{user?.role}</span>} />
              </Group>
              <Group theme={theme} title="Security & Cloud">
                <Row theme={theme} label="Account Security" subLabel="Two-factor authentication enabled" rightElement={<ChevronRight size={14} className="opacity-20" />} />
                <Row theme={theme} label="WebOS Cloud Storage" subLabel="500 GB Tier (Bypass Promo)" rightElement={<span className="text-[11px] font-bold opacity-40">Active</span>} />
              </Group>
              <div className="flex justify-center pt-4">
                 <button onClick={onLogout} className="px-10 py-3 rounded-2xl bg-red-500/10 text-red-500 font-black text-[10px] uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all shadow-lg active:scale-95">Sign Out of WebOS...</button>
              </div>
            </div>
          )}

          {activeTab === 'wifi' && (
            <div className="animate-fade-in">
              <h1 className="text-3xl font-black tracking-tight mb-8">Wi-Fi</h1>
              <Group theme={theme}>
                <Row theme={theme} label="Wi-Fi" subLabel="Connected to 'WebOS_Home'" rightElement={<Toggle checked={true} onChange={() => {}} />} />
              </Group>
              <Group theme={theme} title="Known Networks">
                <Row theme={theme} label="WebOS_Home" subLabel="Security: WPA3" rightElement={<Lock size={14} className="opacity-20" />} />
                <Row theme={theme} label="Guest_Network" subLabel="Security: Open" rightElement={<div className="w-14" />} />
              </Group>
            </div>
          )}

          {activeTab === 'bluetooth' && (
            <div className="animate-fade-in">
              <h1 className="text-3xl font-black tracking-tight mb-8">Bluetooth</h1>
              <Group theme={theme}>
                <Row theme={theme} label="Bluetooth" subLabel="On" rightElement={<Toggle checked={true} onChange={() => {}} />} />
              </Group>
              <Group theme={theme} title="My Devices">
                <Row theme={theme} label="WebOS AirPods" subLabel="Connected" rightElement={<Battery size={14} className="text-green-500" />} />
                <Row theme={theme} label="Magic Trackpad" subLabel="Connected" rightElement={<Battery size={14} className="text-green-500" />} />
                <Row theme={theme} label="Sony WH-1000XM5" subLabel="Not Connected" rightElement={<ChevronRight size={14} className="opacity-20" />} />
              </Group>
            </div>
          )}

          {activeTab === 'battery' && (
            <div className="animate-fade-in">
              <h1 className="text-3xl font-black tracking-tight mb-8">Battery</h1>
              <div className={`flex flex-col items-center mb-10 p-8 rounded-[2.5rem] border shadow-sm ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-gradient-to-br from-green-500/20 to-green-600/5 border-green-500/20'}`}>
                  <div className="text-5xl font-black text-green-500 mb-2">94%</div>
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Power Source: Power Adapter</div>
              </div>
              <Group theme={theme}>
                <Row theme={theme} label="Low Power Mode" subLabel="Reduces energy usage to increase battery life" rightElement={<Toggle checked={false} onChange={() => {}} />} />
                <Row theme={theme} label="Battery Health" subLabel="Normal (100%)" rightElement={<ChevronRight size={14} className="opacity-20" />} />
              </Group>
            </div>
          )}

          {activeTab === 'general' && (
            <div className="animate-fade-in">
              <h1 className="text-3xl font-black tracking-tight mb-8">General</h1>
              <Group theme={theme} title="Software & Systems">
                <Row theme={theme} label="About" icon={<Info size={14} />} rightElement={<ChevronRight size={14} className="opacity-20" />} />
                <Row theme={theme} label="Software Update" icon={<Laptop size={14} />} rightElement={<div className="flex items-center gap-2"><span className="text-[10px] bg-red-500 text-white px-2 py-0.5 rounded-full font-bold">1</span><ChevronRight size={14} className="opacity-20" /></div>} />
              </Group>
              
              <Group theme={theme} title="App Experience">
                <Row 
                  theme={theme} 
                  label="Open Web Apps Externally" 
                  icon={<ExternalLink size={14} />}
                  subLabel="Launch web apps in your primary browser instead of a window"
                  rightElement={<Toggle checked={settings.openInNewTab} onChange={(v) => setSettings({...settings, openInNewTab: v})} />} 
                />
              </Group>

              <Group theme={theme} title="System Resources">
                <Row theme={theme} label="Storage" icon={<HardDrive size={14} />} rightElement={<div className="flex items-center gap-3"><span className="text-[11px] font-bold opacity-40">64 GB of 128 GB used</span><ChevronRight size={14} className="opacity-20" /></div>} />
                <Row theme={theme} label="AirDrop" icon={<Share2 size={14} />} rightElement={<span className="text-[11px] font-bold opacity-40">Contacts Only</span>} />
              </Group>
            </div>
          )}

          {activeTab === 'accessibility' && (
            <div className="animate-fade-in">
              <h1 className="text-3xl font-black tracking-tight mb-8">Accessibility</h1>
              <Group theme={theme} title="Vision">
                <Row theme={theme} label="VoiceOver" subLabel="Off" rightElement={<ChevronRight size={14} className="opacity-20" />} />
                <Row theme={theme} label="Zoom" subLabel="Off" rightElement={<ChevronRight size={14} className="opacity-20" />} />
                <Row theme={theme} label="Display & Text Size" rightElement={<ChevronRight size={14} className="opacity-20" />} />
              </Group>
              <Group theme={theme} title="Physical and Motor">
                <Row theme={theme} label="Pointer Control" icon={<MousePointer2 size={14} />} rightElement={<ChevronRight size={14} className="opacity-20" />} />
                <Row theme={theme} label="Keyboard" rightElement={<ChevronRight size={14} className="opacity-20" />} />
              </Group>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="animate-fade-in">
              <h1 className="text-3xl font-black tracking-tight mb-8">Appearance</h1>
              <Group theme={theme} title="Theme Mode">
                <div className="grid grid-cols-3 gap-4 p-5">
                  {(['light', 'dark', 'auto'] as Theme[]).map(t => (
                    <button key={t} onClick={() => setSettings({ ...settings, theme: t })} className={`flex flex-col items-center gap-2 p-2 rounded-2xl transition-all ${settings.theme === t ? (theme === 'dark' ? 'bg-white/10' : 'bg-black/5') : 'opacity-60'}`}>
                      <div className={`w-full aspect-video rounded-xl border-2 flex items-center justify-center ${settings.theme === t ? 'border-blue-500 bg-blue-500/10' : (theme === 'dark' ? 'border-white/10' : 'border-black/10')}`}>
                        {t === 'light' ? <Sun size={20} /> : t === 'dark' ? <Moon size={20} /> : <Monitor size={20} />}
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest capitalize">{t}</span>
                    </button>
                  ))}
                </div>
              </Group>
              <Group theme={theme} title="Desktop Wallpaper">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-5">
                  {WALLPAPERS.map((wp, idx) => (
                    <button key={idx} onClick={() => setSettings({ ...settings, wallpaper: wp })} className={`aspect-video rounded-xl overflow-hidden border-2 transition-all ${settings.wallpaper === wp ? 'border-blue-500 scale-105 shadow-xl' : (theme === 'dark' ? 'border-white/5 opacity-60' : 'border-black/10 opacity-60')}`}>
                      <img src={wp} className="w-full h-full object-cover" alt="" />
                    </button>
                  ))}
                </div>
              </Group>
            </div>
          )}

          {activeTab === 'lockscreen' && (
            <div className="animate-fade-in">
              <h1 className="text-3xl font-black tracking-tight mb-8">Lock Screen</h1>
              <div className="flex flex-col gap-8">
                <div className="relative w-full aspect-video rounded-[2rem] overflow-hidden border shadow-2xl bg-cover bg-center transition-all duration-700" style={{ backgroundImage: `url(${settings.wallpaper})` }}>
                  <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />
                  <div className={`absolute transition-all duration-500 flex flex-col items-center text-white pointer-events-none ${getFontClass(ls.clockFont)}`} style={{ left: `${ls.clockPos.x}%`, top: `${ls.clockPos.y}%`, transform: 'translate(-50%, -50%)', textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}>
                    <h1 className="text-[3vw] leading-none">12:45</h1>
                    {ls.message && <p className="text-[0.8vw] opacity-60 italic mt-1 max-w-[80px] truncate">"{ls.message}"</p>}
                  </div>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {ls.widgets.includes('weather') && <div className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/10"><CloudSun size={12} /></div>}
                    {ls.widgets.includes('battery') && <div className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/10"><Zap size={12} className="text-green-400" /></div>}
                  </div>
                </div>

                <Group theme={theme} title="Typography">
                  <div className="p-4 grid grid-cols-5 gap-2">
                    {fonts.map(f => (
                      <button key={f} onClick={() => updateLS({ clockFont: f as any })} className={`aspect-square rounded-xl flex flex-col items-center justify-center transition-all border ${ls.clockFont === f ? 'bg-blue-600 border-blue-500 text-white shadow-lg' : theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`}>
                        <span className="text-lg font-bold">Aa</span>
                        <span className="text-[7px] font-black uppercase opacity-40 mt-1">{f}</span>
                      </button>
                    ))}
                  </div>
                </Group>

                <Group theme={theme} title="Position & Widgets">
                  <div className="px-5 py-4 space-y-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center"><span className="text-[11px] font-black uppercase opacity-40">Clock X</span><input type="range" min="10" max="90" value={ls.clockPos.x} onChange={e => updateLS({ clockPos: { ...ls.clockPos, x: parseInt(e.target.value) }})} className="w-48 accent-blue-600" /></div>
                      <div className="flex justify-between items-center"><span className="text-[11px] font-black uppercase opacity-40">Clock Y</span><input type="range" min="10" max="45" value={ls.clockPos.y} onChange={e => updateLS({ clockPos: { ...ls.clockPos, y: parseInt(e.target.value) }})} className="w-48 accent-blue-600" /></div>
                    </div>
                    <div className="h-[1px] bg-current opacity-5" />
                    <div className="flex justify-between items-center">
                      <span className="text-[13px] font-bold">Weather Widget</span>
                      <Toggle checked={ls.widgets.includes('weather')} onChange={() => updateLS({ widgets: ls.widgets.includes('weather') ? ls.widgets.filter(w => w !== 'weather') : [...ls.widgets, 'weather'] })} />
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[13px] font-bold">Battery Widget</span>
                      <Toggle checked={ls.widgets.includes('battery')} onChange={() => updateLS({ widgets: ls.widgets.includes('battery') ? ls.widgets.filter(w => w !== 'battery') : [...ls.widgets, 'battery'] })} />
                    </div>
                  </div>
                </Group>
              </div>
            </div>
          )}

          {activeTab === 'desktop' && (
            <div className="animate-fade-in">
              <h1 className="text-3xl font-black tracking-tight mb-8">Desktop & Dock</h1>
              <Group theme={theme} title="Window Management">
                <Row theme={theme} label="Enable Window Tiling" subLabel="Snap windows to edges or split view" rightElement={<Toggle checked={settings.windowTilingEnabled} onChange={v => setSettings({...settings, windowTilingEnabled: v})} />} />
                <Row theme={theme} label="Drag to Tile" subLabel="Hold window at edge to see preview" rightElement={<Toggle checked={settings.dragToTileEnabled} onChange={v => setSettings({...settings, dragToTileEnabled: v})} />} />
              </Group>
              <Group theme={theme} title="Dock Appearance">
                <div className="px-5 py-4 space-y-4">
                  <div className="flex justify-between items-center"><span className="text-[13px] font-bold">Icon Size</span><div className="flex items-center gap-4"><span className="text-[10px] opacity-40 font-black">{settings.dockIconSize}px</span><input type="range" min="32" max="128" value={settings.dockIconSize} onChange={e => setSettings({...settings, dockIconSize: parseInt(e.target.value)})} className="w-48 accent-blue-600" /></div></div>
                  <div className="flex justify-between items-center"><span className="text-[13px] font-bold">Magnification</span><Toggle checked={settings.dockMagnifier} onChange={v => setSettings({...settings, dockMagnifier: v})} /></div>
                </div>
              </Group>
            </div>
          )}

          {activeTab === 'displays' && (
            <div className="animate-fade-in">
              <h1 className="text-3xl font-black tracking-tight mb-8">Displays</h1>
              <div className={`mb-10 p-8 rounded-[2.5rem] border shadow-xl flex flex-col items-center ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-black/5'}`}>
                  <div className={`w-32 h-32 rounded-2xl flex items-center justify-center text-blue-500 mb-6 ${theme === 'dark' ? 'bg-blue-500/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]' : 'bg-blue-500/10'}`}>
                      <Monitor size={64} />
                  </div>
                  <h3 className="text-xl font-black mb-1">Integrated Display</h3>
                  <p className="text-[11px] font-bold opacity-40 uppercase tracking-widest">Built-in Retina Display</p>
              </div>
              <Group theme={theme}>
                <Row theme={theme} label="Brightness" rightElement={<input type="range" min="0" max="100" value={settings.brightness} onChange={e => setSettings({...settings, brightness: parseInt(e.target.value)})} className="w-48 accent-blue-600" />} />
                <Row theme={theme} label="Night Shift" subLabel="Schedules warmer colors for night time" rightElement={<Toggle checked={settings.nightLight} onChange={v => setSettings({...settings, nightLight: v})} />} />
              </Group>
              <Group theme={theme} title="Resolution">
                <Row theme={theme} label="Default for Display" rightElement={<div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />} />
                <Row theme={theme} label="Scaled" rightElement={<ChevronRight size={14} className="opacity-20" />} />
              </Group>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsApp;
