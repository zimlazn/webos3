
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { UserProfile, AppConfig } from '../types';
import { SYSTEM_APPS, STORE_APPS } from '../constants';

interface FSItem {
  id: string;
  name: string;
  type: 'folder' | 'file' | 'app';
  parentId: string | null;
  content?: string;
}

interface TerminalProps {
  theme: 'light' | 'dark';
  user: UserProfile;
  onOpenApp?: (app: AppConfig) => void;
  onClose?: () => void;
  onLogout?: () => void;
}

const STORAGE_KEY = 'webos_fs_v3';

const TerminalApp: React.FC<TerminalProps> = ({ theme, user, onOpenApp, onClose, onLogout }) => {
  const [history, setHistory] = useState<string[]>(['Last login: ' + new Date().toUTCString() + ' on ttys000']);
  const [commandBuffer, setCommandBuffer] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [input, setInput] = useState('');
  const [currentFolderId, setCurrentFolderId] = useState<string>('root_drive');
  const [path, setPath] = useState('~');
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [history]);

  const getFS = (): FSItem[] => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  };

  const saveFS = (fs: FSItem[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fs));
  };

  const executeCommand = (cmdStr: string) => {
    const args = cmdStr.trim().split(/\s+/);
    const cmd = args[0].toLowerCase();
    const param = args.slice(1).join(' ');
    
    let output = '';
    const fs = getFS();

    switch(cmd) {
      case 'help':
        output = 'Available commands: ls, cd, pwd, mkdir, touch, rm, clear, whoami, date, uptime, neofetch, open, reboot, shutdown, exit';
        break;

      case 'clear':
        setHistory([]);
        return;

      case 'whoami':
        output = user.username;
        break;

      case 'pwd':
        output = `/Users/${user.username}/${path === '~' ? '' : path.replace('~/', '')}`;
        break;

      case 'date':
        output = new Date().toString();
        break;

      case 'uptime':
        output = 'up 2 days, 4:21, 3 users, load averages: 2.14 2.05 1.98';
        break;

      case 'ls':
        const items = fs.filter(i => i.parentId === currentFolderId);
        output = items.map(i => i.type === 'folder' ? `${i.name}/` : i.name).join('  ');
        break;

      case 'mkdir':
        if (!param) { output = 'mkdir: missing operand'; break; }
        const newFolder: FSItem = { id: Math.random().toString(36).substr(2, 9), name: param, type: 'folder', parentId: currentFolderId };
        saveFS([...fs, newFolder]);
        break;

      case 'touch':
        if (!param) { output = 'touch: missing file operand'; break; }
        const newFile: FSItem = { id: Math.random().toString(36).substr(2, 9), name: param, type: 'file', parentId: currentFolderId, content: '' };
        saveFS([...fs, newFile]);
        break;

      case 'rm':
        if (!param) { output = 'rm: missing operand'; break; }
        const toDelete = fs.find(i => i.name === param && i.parentId === currentFolderId);
        if (toDelete) {
            saveFS(fs.filter(i => i.id !== toDelete.id));
        } else {
            output = `rm: ${param}: No such file or directory`;
        }
        break;

      case 'cd':
        if (!param || param === '~') {
          setCurrentFolderId('root_drive');
          setPath('~');
        } else if (param === '..') {
          const current = fs.find(i => i.id === currentFolderId);
          if (current && current.parentId) {
            setCurrentFolderId(current.parentId);
            const parent = fs.find(i => i.id === current.parentId);
            setPath(parent?.id === 'root_drive' ? '~' : `~/${parent?.name}`);
          }
        } else {
          const target = fs.find(i => i.name === param && i.type === 'folder' && i.parentId === currentFolderId);
          if (target) {
            setCurrentFolderId(target.id);
            setPath(`~/${target.name}`);
          } else {
            output = `cd: no such directory: ${param}`;
          }
        }
        break;

      case 'open':
        if (!param) { output = 'open: missing operand'; break; }
        if (param === '.') {
          const finder = SYSTEM_APPS.find(a => a.id === 'finder');
          if (finder && onOpenApp) onOpenApp(finder);
          break;
        }
        const app = [...SYSTEM_APPS, ...STORE_APPS].find(a => a.name.toLowerCase() === param.toLowerCase() || a.id === param.toLowerCase());
        if (app && onOpenApp) {
          onOpenApp(app);
        } else {
          output = `open: command not found: ${param}`;
        }
        break;

      case 'neofetch':
        // Fix: Escaped the backtick and backslashes in ASCII art to prevent closing the template literal early
        output = `
   .--.      OS: WebOS 3.0 Tahoe
  |o_o |     Host: Virtual Browser Container
  |:_/ |     Kernel: WebOS-Kernel-v3
 //   \\\\ \\\\    Shell: wsh (WebOS Shell)
(|     | )   Uptime: 4 hours, 21 mins
/'\\\\_   _/\\\`\\\\  CPU: Cookies Quantum G3
\\\\___)=(___/  Memory: 32GB (Browser Isolated)
        `;
        break;

      case 'exit':
        if (onClose) onClose();
        break;

      case 'reboot':
      case 'shutdown':
        if (onLogout) onLogout();
        break;

      default:
        output = `command not found: ${cmd}`;
    }

    if (output) {
      setHistory(prev => [...prev, output]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      const val = input.trim();
      setHistory(prev => [...prev, `${user.username}@WebOS ${path} % ${input}`]);
      if (val) {
        setCommandBuffer(prev => [val, ...prev]);
        executeCommand(val);
      }
      setInput('');
      setHistoryIndex(-1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex < commandBuffer.length - 1) {
        const nextIdx = historyIndex + 1;
        setHistoryIndex(nextIdx);
        setInput(commandBuffer[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(commandBuffer[nextIdx]);
      } else {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  return (
    <div 
      className={`h-full flex flex-col font-mono text-sm overflow-hidden p-3 transition-colors ${theme === 'dark' ? 'bg-black text-white' : 'bg-zinc-900 text-white'}`}
      onClick={() => inputRef.current?.focus()}
    >
      <div ref={scrollRef} className="flex-1 overflow-y-auto custom-scrollbar whitespace-pre-wrap pb-2">
        {history.map((line, i) => (
          <div key={i} className="mb-0.5 leading-relaxed">{line}</div>
        ))}
        <div className="flex items-center flex-wrap gap-x-2">
          <span className="text-emerald-400 font-bold">{user.username}@WebOS</span>
          <span className="text-blue-400 font-bold">{path}</span>
          <span className="font-bold">%</span>
          <div className="flex-1 relative min-w-[10px]">
            <input 
              ref={inputRef}
              autoFocus 
              className="absolute inset-0 bg-transparent border-none outline-none text-white w-full opacity-0 z-10"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              autoComplete="off"
            />
            <div className="flex items-center">
                <span>{input}</span>
                <span className="w-2 h-4 bg-white/60 ml-0.5 animate-[blink_1s_infinite]" />
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default TerminalApp;
