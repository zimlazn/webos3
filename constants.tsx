
import React from 'react';
import { AppConfig, Theme } from './types';

export const WebOSLogo = ({ size = 24, className = "", theme = 'light' }: { size?: number, className?: string, theme?: Theme }) => {
  const logoUrl = theme === 'dark' 
    ? 'https://i.imgur.com/kJ0EYP1.png' 
    : 'https://i.imgur.com/vZiNUNt.png';
  return (
    <div className={`flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <img src={logoUrl} alt="WebOS" className="w-full h-full object-contain" />
    </div>
  );
};

export const LAUNCHPAD_ICON = {
  light: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/302.png',
  dark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/303.png'
};

export const WALLPAPERS = [
  'https://www.iclarified.com/images/news/97556/465566/465566-960.avif', // Sequoia Light (Tahoe)
  'https://www.iclarified.com/images/news/97556/465563/465563-960.avif', // Sequoia Dark (Tahoe)
  'https://4kwallpapers.com/images/wallpapers/macos-tahoe-26-5120x2880-22674.jpg',
  'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=2000',
  'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&q=80&w=2000',
  'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=2000'
];

export const getAppIcon = (app: AppConfig | undefined, theme: Theme): string => {
  if (!app) return '';
  return theme === 'dark' ? app.iconDark : app.iconLight;
};

// All icons are now standardized to 256x256 as per user request.
const BASE_SCALE = 1.0;

export const SYSTEM_APPS: AppConfig[] = [
  // --- SYSTEM & CORE ---
  { id: 'finder', name: 'Finder', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/144.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/144.png', isSystem: true, category: 'System' },
  { id: 'safari', name: 'Safari', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/159.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/3.png', isSystem: true, category: 'Browsers' },
  { id: 'jumpinto', name: 'Jumpinto', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/351.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/351.png', isSystem: true, category: 'Utilities', url: 'https://jumpinto.com' },
  { id: 'appstore', name: 'App Store', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/176.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/38.png', isSystem: true, category: 'System' },
  { id: 'settings', name: 'Settings', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/19.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/132.png', isSystem: true, category: 'System' },
  { id: 'calculator', name: 'Calculator', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/52.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/131.png', isSystem: true, category: 'Utilities' },
  { id: 'calendar', name: 'Calendar', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/203.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/7.png', isSystem: true, category: 'Utilities' },
  { id: 'about', name: 'About This WebOS', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/210.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/304.png', isSystem: true, category: 'System' },
  { id: 'preview', name: 'Preview', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/83.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/82.png', isSystem: true, category: 'Utilities' },

  // --- SYSTEM UTILITIES ---
  { id: 'activity_monitor', name: 'Activity Monitor', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/138.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/138.png', isSystem: true, category: 'Utilities' },
  { id: 'disk_utility', name: 'Disk Utility', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/112.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/112.png', isSystem: true, category: 'Utilities' },
  { id: 'terminal', name: 'Terminal', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/5.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/5.png', isSystem: true, category: 'Utilities' },
  { id: 'console', name: 'Console', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/66.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/66.png', isSystem: true, category: 'Utilities' },
  { id: 'keychain', name: 'Keychain Access', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/188.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/188.png', isSystem: true, category: 'Utilities' },
  { id: 'migration', name: 'Migration Assistant', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/79.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/79.png', isSystem: true, category: 'Utilities' },
  { id: 'fontbook', name: 'Font Book', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/20.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/20.png', isSystem: true, category: 'Utilities' },
  { id: 'screenshot', name: 'Screenshot', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/181.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/181.png', isSystem: true, category: 'Utilities' },
  { id: 'script_editor', name: 'Script Editor', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/65.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/65.png', isSystem: true, category: 'Utilities' },
  { id: 'audio_midi', name: 'Audio MIDI Setup', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/171.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/171.png', isSystem: true, category: 'Utilities' },
  { id: 'colorsync', name: 'ColorSync Utility', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/139.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/71.png', isSystem: true, category: 'Utilities' },
  { id: 'color_meter', name: 'Digital Color Meter', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/61.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/157.png', isSystem: true, category: 'Utilities' },
  { id: 'wireless', name: 'Wireless Diagnostics', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/50.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/50.png', isSystem: true, category: 'Utilities' },
  { id: 'timemachine', name: 'Time Machine', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/190.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/140.png', isSystem: true, category: 'Utilities' },

  // --- PRODUCTIVITY CORE ---
  { id: 'notes', name: 'Notes', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/49.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/1.png', isSystem: true, category: 'Productivity' },
  { id: 'reminders', name: 'Reminders', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/16.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/55.png', isSystem: true, category: 'Productivity' },
  { id: 'contacts', name: 'Contacts', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/87.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/91.png', isSystem: true, category: 'Productivity' },
  { id: 'mail', name: 'Mail', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/69.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/85.png', isSystem: true, category: 'Communication' },
  { id: 'stickies', name: 'Stickies', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/23.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/23.png', isSystem: true, category: 'Productivity' },
  { id: 'freeform', name: 'Freeform', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/31.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/129.png', isSystem: true, category: 'Productivity' },
  { id: 'messages', name: 'Messages', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/122.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/84.png', isSystem: true, category: 'Communication' },
  { id: 'facetime', name: 'FaceTime', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/173.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/88.png', isSystem: true, category: 'Communication' },
  { id: 'photos', name: 'Photos', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/18.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/86.png', isSystem: true, category: 'Media' },
  { id: 'photobooth', name: 'Photo Booth', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/150.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/17.png', isSystem: true, category: 'Media' },
  { id: 'quicktime', name: 'QuickTime Player', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/160.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/2.png', isSystem: true, category: 'Media' },
  { id: 'voicememos', name: 'Voice Memos', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/165.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/165.png', isSystem: true, category: 'Media' },
];

export const STORE_APPS: AppConfig[] = [
  // --- MEDIA & ENTERTAINMENT ---
  { id: 'youtube', name: 'YouTube', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/42.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/81.png', category: 'Video & Music', url: 'https://www.youtube.com/embed' },
  { id: 'yt_music', name: 'YouTube Music', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/355.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/355.png', category: 'Video & Music', url: 'https://music.youtube.com' },
  { id: 'soundcloud', name: 'SoundCloud', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/147.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/147.png', category: 'Video & Music', url: 'https://soundcloud.com' },
  { id: 'spotify', name: 'Spotify', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/194.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/194.png', category: 'Video & Music', url: 'https://open.spotify.com' },
  { id: 'apple_music', name: 'Apple Music', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/37.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/37.png', category: 'Video & Music', url: 'https://music.apple.com' },
  { id: 'apple_tv', name: 'Apple TV', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/204.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/164.png', category: 'Video & Music', url: 'https://tv.apple.com' },
  { id: 'netflix', name: 'Netflix', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/186.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/186.png', category: 'Video & Music', url: 'https://www.netflix.com' },
  { id: 'disney_plus', name: 'Disney+', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/41.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/9.png', category: 'Video & Music', url: 'https://www.disneyplus.com' },
  { id: 'twitch', name: 'Twitch', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/40.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/24.png', category: 'Video & Music', url: 'https://www.twitch.tv' },
  { id: 'podcasts', name: 'Podcasts', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/179.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/73.png', category: 'Video & Music', url: 'https://podcasts.google.com' },

  // --- SOCIAL & COMMUNICATION ---
  { id: 'tiktok', name: 'TikTok', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/175.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/175.png', category: 'Social', url: 'https://www.tiktok.com' },
  { id: 'line', name: 'LINE', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/90.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/90.png', category: 'Social', url: 'https://line.me' },
  { id: 'whatsapp', name: 'WhatsApp', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/174.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/54.png', category: 'Communication', url: 'https://web.whatsapp.com' },
  { id: 'telegram', name: 'Telegram', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/199.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/67.png', category: 'Communication', url: 'https://web.telegram.org' },
  { id: 'discord', name: 'Discord', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/195.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/142.png', category: 'Communication', url: 'https://discord.com/app' },
  { id: 'slack', name: 'Slack', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/196.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/76.png', category: 'Communication', url: 'https://slack.com' },
  { id: 'x_twitter', name: 'X', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/166.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/36.png', category: 'Social', url: 'https://x.com' },
  { id: 'reddit', name: 'Reddit', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/28.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/124.png', category: 'Social', url: 'https://www.reddit.com' },
  { id: 'instagram', name: 'Instagram', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/33.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/80.png', category: 'Social', url: 'https://www.instagram.com' },
  { id: 'facebook', name: 'Facebook', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/78.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/78.png', category: 'Social', url: 'https://www.facebook.com' },

  // --- BROWSERS ---
  { id: 'chrome', name: 'Google Chrome', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/68.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/127.png', category: 'Browsers', url: 'https://www.google.com/search?igu=1' },
  { id: 'firefox', name: 'Mozilla Firefox', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/172.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/63.png', category: 'Browsers', url: 'https://www.mozilla.org' },

  // --- WORK, DEV & AI ---
  { id: 'google_docs', name: 'Google Docs', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/12.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/72.png', category: 'Productivity', url: 'https://docs.google.com' },
  { id: 'notion', name: 'Notion', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/197.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/56.png', category: 'Productivity', url: 'https://www.notion.so' },
  { id: 'figma', name: 'Figma', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/151.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/26.png', category: 'Design', url: 'https://www.figma.com' },
  { id: 'chatgpt', name: 'ChatGPT', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/11.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/177.png', category: 'AI Tools', url: 'https://chatgpt.com' },
  { id: 'gemini', name: 'Google Gemini', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/35.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/70.png', category: 'AI Tools', url: 'https://gemini.google.com' },
  { id: 'claude', name: 'Claude', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/47.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/180.png', category: 'AI Tools', url: 'https://claude.ai' },
  { id: 'github', name: 'GitHub', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/143.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/143.png', category: 'Development', url: 'https://github.com' },
  { id: 'vscode', name: 'VSCode', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/126.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/126.png', category: 'Development', url: 'https://vscode.dev' },

  // --- GAMES ---
  { id: 'chess', name: 'Chess.com', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/13.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/170.png', category: 'Entertainment', url: 'https://www.chess.com' },
  { id: 'lichess', name: 'Lichess', visualScale: BASE_SCALE, iconLight: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/44.png', iconDark: 'https://raw.githubusercontent.com/zimlazn/iconwos/refs/heads/main/44.png', category: 'Entertainment', url: 'https://lichess.org' },
];
