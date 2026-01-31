import React, { useState, useEffect, useRef } from 'react';
import { Cpu, Zap, Activity, HardDrive, Network, X } from 'lucide-react';

const ActivityMonitor: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const [activeTab, setActiveTab] = useState('CPU');
  const [cpuUsage, setCpuUsage] = useState<number[]>(Array(30).fill(0));
  const [memUsage, setMemUsage] = useState<number[]>(Array(30).fill(40));
  const [processes, setProcesses] = useState([
    { id: 1, name: 'WebOS Kernel', cpu: 1.2, mem: 450, user: 'root' },
    { id: 2, name: 'Finder', cpu: 0.5, mem: 120, user: 'admin' },
    { id: 3, name: 'WindowServer', cpu: 4.8, mem: 890, user: 'root' },
    { id: 4, name: 'Safari', cpu: 12.4, mem: 1240, user: 'admin' },
    { id: 5, name: 'Terminal', cpu: 0.1, mem: 45, user: 'admin' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage(prev => [...prev.slice(1), Math.floor(Math.random() * 25)]);
      setMemUsage(prev => [...prev.slice(1), 40 + Math.floor(Math.random() * 5)]);
      setProcesses(prev => prev.map(p => ({
        ...p,
        cpu: parseFloat((Math.random() * 15).toFixed(1))
      })));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const Graph = ({ data, color }: { data: number[], color: string }) => (
    <div className="h-24 w-full flex items-end gap-[2px] bg-black/5 rounded-xl overflow-hidden p-1 border border-black/5">
      {data.map((val, i) => (
        <div 
          key={i} 
          className={`flex-1 ${color} rounded-t-sm transition-all duration-1000`} 
          style={{ height: `${val}%` }} 
        />
      ))}
    </div>
  );

  return (
    <div className={`h-full flex flex-col ${theme === 'dark' ? 'bg-[#1e1e1e] text-white' : 'bg-[#efeff4] text-black'}`}>
      <div className={`h-12 border-b flex items-center px-4 gap-6 shrink-0 ${theme === 'dark' ? 'bg-black/20 border-white/5' : 'bg-white border-black/5'}`}>
         {(['CPU', 'Memory', 'Energy', 'Disk', 'Network'] as const).map(tab => (
           <button 
            key={tab} 
            onClick={() => setActiveTab(tab)}
            className={`text-[11px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'text-blue-500' : 'opacity-40 hover:opacity-100'}`}
           >
             {tab}
           </button>
         ))}
      </div>

      <div className="flex-1 flex flex-col overflow-hidden p-4 gap-4">
        <div className="grid grid-cols-2 gap-4 h-48">
           <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-black/5 shadow-sm'}`}>
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-40">CPU Load</span>
                <span className="text-xl font-black text-blue-500">{cpuUsage[cpuUsage.length-1]}%</span>
              </div>
              <Graph data={cpuUsage} color="bg-blue-500" />
           </div>
           <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-black/5 shadow-sm'}`}>
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Memory Used</span>
                <span className="text-xl font-black text-purple-500">12.4 GB</span>
              </div>
              <Graph data={memUsage} color="bg-purple-500" />
           </div>
        </div>

        <div className={`flex-1 rounded-2xl border overflow-hidden flex flex-col ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-black/5'}`}>
           <table className="w-full text-left text-[11px]">
              <thead className={`border-b ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}>
                <tr>
                  <th className="px-4 py-2 font-black uppercase tracking-widest opacity-40">Process Name</th>
                  <th className="px-4 py-2 font-black uppercase tracking-widest opacity-40">% CPU</th>
                  <th className="px-4 py-2 font-black uppercase tracking-widest opacity-40">Memory</th>
                  <th className="px-4 py-2 font-black uppercase tracking-widest opacity-40">User</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {processes.map(p => (
                  <tr key={p.id} className="hover:bg-blue-500/10 transition-colors cursor-pointer group">
                    <td className="px-4 py-2 font-bold flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-green-500" />
                       {p.name}
                    </td>
                    <td className="px-4 py-2 opacity-60 font-mono">{p.cpu}%</td>
                    <td className="px-4 py-2 opacity-60 font-mono">{p.mem} MB</td>
                    <td className="px-4 py-2 opacity-60 uppercase font-black tracking-tighter">{p.user}</td>
                  </tr>
                ))}
              </tbody>
           </table>
        </div>
      </div>

      <div className={`h-10 px-4 border-t flex items-center justify-between shrink-0 ${theme === 'dark' ? 'bg-black/20 border-white/5' : 'bg-black/5 border-black/5'}`}>
         <div className="flex gap-4">
           <button className="text-[10px] font-black uppercase tracking-widest text-red-500 flex items-center gap-1 hover:brightness-110"><X size={14}/> Force Quit</button>
         </div>
         <span className="text-[10px] font-bold opacity-30">Threads: 452 • Handlers: 1.2k</span>
      </div>
    </div>
  );
};

export default ActivityMonitor;