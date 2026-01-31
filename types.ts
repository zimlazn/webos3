
import React from 'react';

export type Theme = 'light' | 'dark' | 'auto';
export type TilingState = 'none' | 'left' | 'right' | 'full';

export interface Notification {
  id: string;
  appId: string;
  appName: string;
  title: string;
  message: string;
  type?: 'info' | 'error' | 'warning' | 'time-sensitive';
  timestamp: number;
  actionUrl?: string; // URL to open when notification is clicked
}

export interface UserProfile {
  username: string;
  fullName?: string;
  email: string;
  role?: string;
  isLoggedIn: boolean;
  isLocked: boolean;
  password?: string;
  passwordHint?: string;
  avatarUrl?: string;
}

export interface MenuItem {
  label: string;
  action?: () => void;
  shortcut?: string;
  separator?: boolean;
  disabled?: boolean;
}

export interface AppMenu {
  title: string;
  items: MenuItem[];
}

export interface AppConfig {
  id: string;
  name: string;
  iconLight: string;
  iconDark: string;
  component?: React.ReactNode;
  url?: string;
  isSystem?: boolean;
  category?: string;
  menus?: AppMenu[];
  defaultWidth?: number;
  defaultHeight?: number;
  visualScale?: number; 
}

export interface WindowState {
  id: string;
  appId: string;
  zIndex: number;
  isMinimized: boolean;
  isMaximized: boolean;
  tilingState: TilingState;
  title: string;
  initialWidth?: number;
  initialHeight?: number;
  originalRect?: { x: number, y: number, width: number, height: number };
}

export interface LockScreenSettings {
  clockFont: 'inter' | 'serif' | 'mono' | 'rounded' | 'display' | 'thin' | 'condensed' | 'italic' | 'stencil';
  clockType: 'standard' | 'roman' | 'arabic';
  clockPos: { x: number; y: number };
  message: string;
  widgets: string[]; 
}

export interface FocusMode {
  id: string;
  name: string;
  icon: string; // Lucide icon name
  color: string;
  isActive: boolean;
}

export interface SystemSettings {
  uiScale: number;
  theme: Theme;
  wallpaper: string;
  brightness: number;
  volume: number;
  dnd: boolean;
  nightLight: boolean;
  openInNewTab: boolean;
  autoPinApps: boolean;
  dockScale: number;
  dockIconSize: number;
  dockMagnifier: boolean;
  dockMagnificationScale: number; // Added: Scale factor (e.g., 1.1 to 1.8)
  dockClickBounce: boolean; // Added: Toggle for click bounce
  libraryIconSize: number;
  geminiEnabled?: boolean;
  lockScreen: LockScreenSettings;
  activeFocusId: string | null;
  focusModes: FocusMode[];
  windowTilingEnabled: boolean;
  dragToTileEnabled: boolean;
  reduceMotion: boolean;
}
