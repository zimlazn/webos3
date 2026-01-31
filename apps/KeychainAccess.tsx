import React, { useState, useEffect } from 'react';
import { Lock, Search, Plus, Trash2, Key, ShieldCheck, Eye, EyeOff } from 'lucide-react';

interface Credential {
  id: string;
  name: string;
  account: string;
  kind: string;
  date: string;
  secret: string;
}

const STORAGE_KEY = 'webos_keychain_v3';

const KeychainAccess: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [showSecret, setShowSecret] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setCredentials(JSON.parse(saved));
    else {
      const initial = [
        { id: '1', name: 'Apple ID', account: 'seb@icloud.com', kind: 'Application Password', date: 'Yesterday', secret: '********' },
        { id: '2', name: 'Google Workspace', account: 'seb.dev@gmail.com', kind: 'Web Password', date: '3 days ago', secret: '********' },
      ];
      setCredentials(initial);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
    }
  }, []);

  const addCredential = () => {
    const name = prompt('Credential Name:');
    if (!name) return;
    const account = prompt('Account/Email:');
    const secret = prompt('Password:');
    const newCred: Credential = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      account: account || '',
      kind: 'Manual Entry',
      date: 'Just now',
      secret: secret || '********'
    };
    const updated = [...credentials, newCred];
    setCredentials(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const deleteCredential = (id: string) => {
    if (!confirm('Permanently delete this item?')) return;
    const updated = credentials.filter(c => c.id !== id);
    setCredentials(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    if (selectedId === id) setSelectedId(null);
  };

  const selectedCred = credentials.find(c => c.id === selectedId);

  return (
    <div className={`h-full flex overflow-hidden ${theme === 'dark' ? 'bg-[#1e1e1e] text-white' : 'bg-[#efeff4] text-black'}`}>
      <div className={`w-56 border-r flex flex-col shrink-0 ${theme === 'dark' ? 'bg-black/10 border-white/5' : 'bg-black/5 border-black/5'}`}>
         <div className="p-4 border-b">
            <button onClick={addCredential} className="w-full py-2 bg-blue-600 text-white rounded-xl text-[11px] font-black uppercase tracking-widest shadow-lg flex items-center justify-center gap-2"><Plus size={14}/> New Item</button>
         </div>
         <div className="p-4 space-y-1">
            <h3 className="text-[10px] font-black uppercase tracking-widest opacity-30 px-2 mb-2">Categories</h3>
            {['All Items', 'Passwords', 'Keys', 'Certificates'].map(cat => (
               <button key={cat} className={`w-full flex items-center gap-3 px-3 py-1.5 rounded-lg text-[12px] font-medium ${cat === 'All Items' ? 'bg-blue-600/10 text-blue-500' : 'opacity-60 hover:opacity-100'}`}>
                  <ShieldCheck size={14} /> {cat}
               </button>
            ))}
         </div>
      </div>

      <div className={`w-80 border-r flex flex-col shrink-0 ${theme === 'dark' ? 'bg-black/5' : 'bg-white'}`}>
         <div className="p-4 border-b">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`}>
               <Search size={14} className="opacity-30" />
               <input type="text" placeholder="Search Keychain" className="bg-transparent outline-none text-[12px] w-full" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
         </div>
         <div className="flex-1 overflow-y-auto custom-scrollbar">
            {credentials.filter(c => c.name.toLowerCase().includes(search.toLowerCase())).map(c => (
               <div key={c.id} onClick={() => setSelectedId(c.id)} className={`p-4 border-b cursor-pointer transition-all ${selectedId === c.id ? 'bg-blue-600 text-white' : theme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-black/5'}`}>
                  <p className="text-[13px] font-bold truncate">{c.name}</p>
                  <p className={`text-[10px] truncate ${selectedId === c.id ? 'opacity-80' : 'opacity-40'}`}>{c.kind}</p>
               </div>
            ))}
         </div>
      </div>

      <div className="flex-1 flex flex-col p-10 animate-fade-in" key={selectedId || 'none'}>
         {selectedCred ? (
            <div className="max-w-xl mx-auto w-full space-y-10">
               <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-3xl bg-blue-600 flex items-center justify-center shadow-2xl"><Key size={40} className="text-white" /></div>
                  <div>
                     <h1 className="text-3xl font-black tracking-tight">{selectedCred.name}</h1>
                     <p className="text-[11px] font-bold opacity-40 uppercase tracking-widest mt-1">{selectedCred.kind}</p>
                  </div>
               </div>

               <div className={`rounded-[2.5rem] border p-8 space-y-6 ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white shadow-xl border-black/5'}`}>
                  <div className="grid grid-cols-2 gap-8">
                     <div><p className="text-[10px] font-black uppercase tracking-widest opacity-30 mb-1">Account</p><p className="text-sm font-bold">{selectedCred.account}</p></div>
                     <div><p className="text-[10px] font-black uppercase tracking-widest opacity-30 mb-1">Modified</p><p className="text-sm font-bold">{selectedCred.date}</p></div>
                  </div>
                  <div className="pt-6 border-t border-current opacity-10" />
                  <div className="relative">
                     <p className="text-[10px] font-black uppercase tracking-widest opacity-30 mb-2">Secret</p>
                     <div className={`flex items-center justify-between p-4 rounded-2xl border ${theme === 'dark' ? 'bg-black/20 border-white/10' : 'bg-black/5 border-black/5'}`}>
                        <p className="font-mono text-lg">{showSecret ? selectedCred.secret : '••••••••••••'}</p>
                        <button onClick={() => setShowSecret(!showSecret)} className="text-blue-500 hover:scale-110 transition-transform">
                           {showSecret ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                     </div>
                  </div>
               </div>

               <div className="flex justify-end gap-3 pt-4">
                  <button onClick={() => deleteCredential(selectedCred.id)} className="px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-500 hover:text-white transition-all border border-red-500/20"><Trash2 size={14}/></button>
               </div>
            </div>
         ) : (
            <div className="h-full flex flex-col items-center justify-center opacity-10">
               <Lock size={80} strokeWidth={1} />
               <p className="text-xl font-black uppercase tracking-[0.3em] mt-4">Secure Storage Vault</p>
            </div>
         )}
      </div>
    </div>
  );
};

export default KeychainAccess;