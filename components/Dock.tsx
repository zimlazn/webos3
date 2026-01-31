
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { AppConfig, Theme, SystemSettings } from '../types';
import { getAppIcon, LAUNCHPAD_ICON } from '../constants';

interface DockProps {
  apps: AppConfig[];
  minimizedWindows: { id: string, name: string, iconUrl: string, appId: string, visualScale?: number }[];
  onLaunch: (app: AppConfig) => void;
  onRestoreMinimized: (id: string) => void;
  onOpenLibrary: () => void;
  activeAppId: string | null;
  theme: Theme;
  settings: SystemSettings;
  isHidden?: boolean;
  bouncingAppId: string | null;
}

const DockIconItem: React.FC<{
  app?: AppConfig;
  win?: { id: string, name: string, iconUrl: string, appId: string, visualScale?: number };
  isLaunchpad?: boolean;
  isActive?: boolean;
  onAction: () => void;
  mouseX: number;
  intensity: number;
  theme: Theme;
  settings: SystemSettings;
  index: number;
  isBouncing?: boolean;
  isBooting: boolean;
  isMinimized?: boolean;
}> = ({ app, win, isLaunchpad, isActive, onAction, mouseX, intensity, theme, settings, index, isBouncing, isBooting, isMinimized }) => {
  const elRef = useRef<HTMLButtonElement>(null);
  const [isPressed, setIsPressed] = useState(false);

  const iconUrl = isLaunchpad 
    ? (theme === 'dark' ? LAUNCHPAD_ICON.dark : LAUNCHPAD_ICON.light)
    : win ? win.iconUrl : getAppIcon(app, theme);

  const name = isLaunchpad ? 'Library' : win ? win.name : app?.name;
  const visualScaleBase = win ? (win.visualScale || 1.0) : (app?.visualScale || 1.0);

  const getScale = () => {
    if (!settings.dockMagnifier || settings.reduceMotion || !elRef.current || intensity <= 0) return 1;
    const rect = elRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const distX = mouseX - centerX;
    
    const spread = settings.dockIconSize * 2.1; 
    const maxMag = settings.dockMagnificationScale;
    
    const proximity = Math.exp(-(distX * distX) / (2 * spread * spread));
    return 1 + (maxMag - 1) * proximity * intensity;
  };

  const currentScale = getScale();
  const layoutWidth = settings.dockIconSize + (settings.dockIconSize * (currentScale - 1) * 0.45);
  const visualIconSize = settings.dockIconSize * currentScale;
  const lift = (currentScale - 1) * 10;

  const handleMouseDown = () => {
    if (settings.dockClickBounce) setIsPressed(true);
    onAction();
  };

  return (
    <button
      ref={elRef}
      onMouseDown={handleMouseDown}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      style={{ 
        width: `${layoutWidth}px`, 
        height: `${settings.dockIconSize}px`,
        margin: `0`,
        transformOrigin: 'bottom center',
        transition: (settings.reduceMotion || intensity > 0.01) ? 'none' : 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        animationDelay: isBooting ? `${index * 70}ms` : '0ms',
        willChange: 'transform, width'
      }}
      className={`group relative flex flex-col items-center justify-center shrink-0 outline-none select-none ${isBooting ? 'animate-dock-item' : ''} ${isMinimized ? 'animate-minimized-appear' : ''}`}
    >
      <div className={`w-full h-full flex items-center justify-center ${isBouncing ? 'animate-mac-bounce' : ''}`}>
        <div 
          style={{ 
            width: `${visualIconSize}px`, 
            height: `${visualIconSize}px`, 
            transform: `scale(${visualScaleBase}) translate3d(0, ${-lift + (isPressed ? 6 : 0)}px, 0)`,
            borderRadius: win ? '1.2rem' : 'none',
            transformOrigin: 'bottom center'
          }}
          className={`flex items-center justify-center pointer-events-none transition-transform duration-200 ${win ? 'bg-white/10 shadow-xl border border-white/20 overflow-hidden' : ''}`}
        >
          <img 
            src={iconUrl} 
            className="w-full h-full object-contain drop-shadow-2xl" 
            alt={name} 
            draggable={false} 
            style={{ filter: `drop-shadow(0 ${lift / 2.5}px ${lift / 1.5}px rgba(0,0,0,0.35))` }}
          />
        </div>
      </div>
      
      {!win && !isLaunchpad && (
        <div className="absolute -bottom-3.5 w-full flex justify-center">
            <div className={`w-1.5 h-1.5 rounded-full bg-current transition-all duration-300 ${isActive ? 'opacity-80 scale-100' : 'opacity-0 scale-0'}`} />
        </div>
      )}

      <div className={`absolute -top-16 scale-0 group-hover:scale-100 bg-black/75 backdrop-blur-3xl text-white text-[11px] font-black uppercase tracking-widest px-4 py-2 rounded-xl whitespace-nowrap transition-all duration-200 pointer-events-none z-[1001] shadow-2xl border border-white/10`}>
        {name}
      </div>
    </button>
  );
};

const Dock: React.FC<DockProps> = ({ apps, minimizedWindows, onLaunch, onRestoreMinimized, onOpenLibrary, activeAppId, theme, settings, isHidden, bouncingAppId }) => {
  const mouseXRef = useRef(0);
  const intensityRef = useRef(0);
  const smoothedMouseXRef = useRef(0);
  const smoothedIntensityRef = useRef(0);
  
  const [renderState, setRenderState] = useState({ x: 0, i: 0 });
  const [isBooted, setIsBooted] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.style.setProperty('--dock-final-scale', settings.dockScale.toString());
  }, [settings.dockScale]);

  useEffect(() => {
    const timer = setTimeout(() => setIsBooted(true), 3500); 
    const loop = () => {
      const lerpFactorX = settings.reduceMotion ? 1 : 0.35;
      const lerpFactorI = settings.reduceMotion ? 1 : 0.1; 
      
      smoothedMouseXRef.current += (mouseXRef.current - smoothedMouseXRef.current) * lerpFactorX;
      smoothedIntensityRef.current += (intensityRef.current - smoothedIntensityRef.current) * lerpFactorI;
      
      setRenderState({ x: smoothedMouseXRef.current, i: smoothedIntensityRef.current });
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      clearTimeout(timer);
    };
  }, [settings.reduceMotion]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!settings.dockMagnifier || isHidden) return;
    const rect = dockRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    const verticalBuffer = 200; 
    const dockCenterY = rect.top + rect.height / 2;
    const distY = Math.abs(e.clientY - dockCenterY);
    
    if (distY < verticalBuffer) {
      mouseXRef.current = e.clientX;
      const rawIntensity = Math.max(0, 1 - (distY / verticalBuffer));
      intensityRef.current = (1 - Math.cos(rawIntensity * Math.PI)) / 2;
    } else {
      intensityRef.current = 0;
    }
  }, [settings.dockMagnifier, isHidden]);

  const handleMouseLeave = () => {
    intensityRef.current = 0;
  };

  return (
    <div 
      ref={dockRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`
        fixed bottom-4 left-1/2 z-[1000] flex items-center rounded-[2.2rem] backdrop-blur-[80px] border 
        ${!isBooted ? 'animate-dock-entrance' : ''}
        shadow-[0_40px_80px_-15px_rgba(0,0,0,0.6),inset_0_1.5px_1.5px_rgba(255,255,255,0.2),inset_0_-1.5px_1.5px_rgba(0,0,0,0.1)]
        ${theme === 'dark' ? 'bg-black/35 border-white/10' : 'bg-white/40 border-white/50'}
        transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
      `}
      style={{ 
        transform: `translateX(-50%) translateY(${isHidden ? 'calc(100% + 50px)' : '0'}) scale(${settings.dockScale})`,
        opacity: isHidden ? 0 : 1,
        padding: `10px 16px`, 
        height: `${settings.dockIconSize + 26}px`, 
        gap: `7px`,
        overflow: 'visible' 
      }}
    >
      <div className="flex items-end h-full" style={{ gap: '7px' }}>
        {apps.map((app, index) => (
          <DockIconItem 
            key={app.id} 
            app={app} 
            index={index} 
            isActive={activeAppId === app.id} 
            onAction={() => onLaunch(app)} 
            mouseX={renderState.x} 
            intensity={renderState.i} 
            theme={theme} 
            settings={settings} 
            isBouncing={bouncingAppId === app.id}
            isBooting={!isBooted}
          />
        ))}
      </div>

      <div 
        className={`flex items-center transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] overflow-hidden`}
        style={{ 
          width: minimizedWindows.length > 0 ? '16px' : '0px', 
          opacity: minimizedWindows.length > 0 ? 1 : 0,
          margin: minimizedWindows.length > 0 ? '0 4px' : '0'
        }}
      >
        <div className={`w-[1px] h-10 ${theme === 'dark' ? 'bg-white/15' : 'bg-black/15'} mx-auto`} />
      </div>

      <div 
        className="flex items-end h-full transition-all duration-500 ease-out overflow-hidden" 
        style={{ 
          gap: '7px',
          width: minimizedWindows.length > 0 ? 'auto' : '0px',
          opacity: minimizedWindows.length > 0 ? 1 : 0
        }}
      >
        {minimizedWindows.map((win, index) => (
          <DockIconItem 
            key={win.id} 
            win={win} 
            isMinimized={true}
            index={apps.length + index} 
            onAction={() => onRestoreMinimized(win.id)} 
            mouseX={renderState.x} 
            intensity={renderState.i} 
            theme={theme} 
            settings={settings} 
            isBooting={!isBooted}
          />
        ))}
      </div>

      <div className={`w-[1px] h-10 mx-1 ${theme === 'dark' ? 'bg-white/10' : 'bg-black/10'} self-center shrink-0`} />
      <div className="flex items-end h-full shrink-0">
        <DockIconItem 
          isLaunchpad 
          index={apps.length + minimizedWindows.length} 
          onAction={onOpenLibrary} 
          mouseX={renderState.x} 
          intensity={renderState.i} 
          theme={theme} 
          settings={settings} 
          isBooting={!isBooted}
        />
      </div>
    </div>
  );
};

export default Dock;
