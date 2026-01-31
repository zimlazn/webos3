
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Inbox, Send, Star, Trash2, FileText, ChevronDown, 
  Search, Mail, SquarePen, Reply, ReplyAll, Forward, 
  Archive, Trash, Folder, Flag, Layout, Sidebar,
  BrainCircuit, Info, X, SendHorizonal
} from 'lucide-react';

interface Email {
  id: string;
  sender: string;
  subject: string;
  body: string;
  date: string;
  unread: boolean;
  category: 'primary' | 'shopping' | 'social';
}

const STORAGE_KEY = 'webos_mail_v3';

const MailApp: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const [emails, setEmails] = useState<Email[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'primary' | 'shopping' | 'social'>('primary');
  const [isComposing, setIsComposing] = useState(false);
  const [newEmail, setNewEmail] = useState({ to: '', subject: '', body: '' });

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      setEmails(parsed);
      if (parsed.length > 0) setSelectedId(parsed[0].id);
    } else {
      const initial = [
        { id: '1', sender: 'Tata CLiQ Luxury', subject: 'Limitless Offers End Tonight', body: 'Discover the latest in premium fashion and home decor. Final hours to shop the Finest Finds collection.', date: '3 June 2025', unread: true, category: 'primary' },
        { id: '2', sender: 'Apple', subject: 'Your Receipt from Apple', body: 'Thank you for your recent purchase. Your subscription to Apple Music has been renewed.', date: 'Yesterday', unread: false, category: 'shopping' },
        { id: '3', sender: 'GitHub', subject: 'Security Alert: Repository Access', body: 'A new SSH key was added to your account. If this was not you, please review your security settings.', date: '2 June 2025', unread: true, category: 'primary' },
      ];
      setEmails(initial as Email[]);
      setSelectedId('1');
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
    }
  }, []);

  useEffect(() => {
    if (emails.length > 0) localStorage.setItem(STORAGE_KEY, JSON.stringify(emails));
  }, [emails]);

  const filteredEmails = useMemo(() => emails.filter(e => e.category === activeTab), [emails, activeTab]);
  const selectedEmail = useMemo(() => emails.find(e => e.id === selectedId) || null, [emails, selectedId]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail.to || !newEmail.subject) return;
    const sentEmail: Email = {
      id: Math.random().toString(36).substr(2, 9),
      sender: 'Me',
      subject: newEmail.subject,
      body: newEmail.body,
      date: 'Just now',
      unread: false,
      category: 'primary'
    };
    setEmails([sentEmail, ...emails]);
    setIsComposing(false);
    setNewEmail({ to: '', subject: '', body: '' });
    alert('Email Sent Successfully!');
  };

  const handleDelete = (id: string) => {
    if (!confirm('Delete this message?')) return;
    const updated = emails.filter(e => e.id !== id);
    setEmails(updated);
    if (selectedId === id) setSelectedId(updated.length > 0 ? updated[0].id : null);
  };

  return (
    <div className={`h-full flex overflow-hidden relative ${theme === 'dark' ? 'bg-[#1e1e1e] text-white' : 'bg-white text-black'}`}>
      {/* Sidebar */}
      <div className={`w-52 border-r flex flex-col p-3 space-y-4 shrink-0 ${theme === 'dark' ? 'bg-black/10 border-white/5' : 'bg-[#f6f6f6] border-black/5'}`}>
        <div className="flex items-center justify-between px-2 py-1">
           <span className="text-[11px] font-black uppercase tracking-widest opacity-40">Mailboxes</span>
           <button onClick={() => setIsComposing(true)} className="text-blue-500 hover:scale-110 transition-transform"><SquarePen size={18} /></button>
        </div>
        <div className="space-y-0.5">
           <button className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-blue-600/10 text-blue-500 text-[13px] font-bold">
              <div className="flex items-center gap-2.5"><Inbox size={16} /> All Inboxes</div>
              <span className="text-[10px] opacity-60">{emails.length}</span>
           </button>
           <button className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-black/5 text-[13px] font-medium opacity-60"><Star size={16} /> VIPs</button>
           <button className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-black/5 text-[13px] font-medium opacity-60"><Send size={16} /> Sent</button>
           <button className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-black/5 text-[13px] font-medium opacity-60"><Trash2 size={16} /> Trash</button>
        </div>
      </div>

      {/* Email List */}
      <div className={`w-80 border-r flex flex-col shrink-0 ${theme === 'dark' ? 'bg-black/5 border-white/5' : 'bg-white border-black/5'}`}>
        <div className="p-4 border-b flex flex-col gap-3">
           <div className="flex items-center justify-between"><h2 className="text-lg font-bold">All Inboxes</h2><div className="flex items-center gap-2 opacity-40"><button><Search size={14} /></button></div></div>
           <div className={`flex p-0.5 rounded-lg ${theme === 'dark' ? 'bg-white/5' : 'bg-black/5'}`}>
              {(['primary', 'shopping', 'social'] as const).map(cat => (
                <button key={cat} onClick={() => setActiveTab(cat)} className={`flex-1 py-1 rounded-md text-[10px] font-bold capitalize transition-all ${activeTab === cat ? 'bg-white shadow-sm text-black' : 'opacity-40'}`}>{cat}</button>
              ))}
           </div>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar">
           {filteredEmails.length === 0 ? <div className="p-8 text-center opacity-20 text-xs font-bold uppercase tracking-widest mt-10">Inbox Empty</div> : filteredEmails.map(email => (
             <div key={email.id} onClick={() => setSelectedId(email.id)} className={`p-4 border-b relative cursor-pointer transition-colors ${selectedId === email.id ? 'bg-blue-600/10' : theme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-black/5'}`}>
               {email.unread && <div className="absolute left-1.5 top-5 w-2.5 h-2.5 bg-blue-500 rounded-full" />}
               <div className="flex justify-between items-start mb-0.5"><h4 className={`text-[13px] font-bold truncate pr-4 ${selectedId === email.id ? 'text-blue-500' : ''}`}>{email.sender}</h4><span className="text-[10px] opacity-40 whitespace-nowrap">{email.date}</span></div>
               <p className="text-[12px] font-semibold truncate leading-tight">{email.subject}</p>
               <p className="text-[11px] opacity-40 line-clamp-2 mt-1">{email.body}</p>
             </div>
           ))}
        </div>
      </div>

      {/* Reader Pane */}
      <div className="flex-1 flex flex-col overflow-hidden bg-transparent">
        <div className={`h-12 border-b flex items-center justify-between px-6 shrink-0 ${theme === 'dark' ? 'border-white/5 bg-black/20' : 'bg-white border-black/5'}`}>
           <div className="flex items-center gap-4 opacity-60">
              <button className="hover:text-blue-500"><Reply size={18} /></button>
              <button className="hover:text-blue-500"><Forward size={18} /></button>
              <div className="w-[1px] h-4 bg-current opacity-10 mx-1" />
              <button onClick={() => selectedId && handleDelete(selectedId)} className="hover:text-red-500"><Trash size={18} /></button>
              <button className="hover:text-blue-500"><Archive size={18} /></button>
           </div>
           <button className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all border ${theme === 'dark' ? 'bg-blue-600/20 text-blue-400 border-blue-400/20' : 'bg-blue-50 text-blue-600 border-blue-100'}`}><BrainCircuit size={14} /> Summarize</button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 max-w-4xl mx-auto w-full animate-fade-in" key={selectedId || 'empty'}>
           {selectedEmail ? (
             <>
               <div className="flex items-center gap-4 mb-8">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold border ${theme === 'dark' ? 'bg-white/10 border-white/10' : 'bg-gray-100 border-black/5'}`}>{selectedEmail.sender.charAt(0)}</div>
                  <div className="flex-1">
                     <div className="flex justify-between items-center"><h1 className="text-xl font-bold">{selectedEmail.sender}</h1><span className="text-[11px] opacity-40">{selectedEmail.date}</span></div>
                     <p className="text-[13px] opacity-60">To: you@webos.system</p>
                  </div>
               </div>
               <h2 className="text-2xl font-black mb-6 tracking-tight">{selectedEmail.subject}</h2>
               <div className="prose prose-sm max-w-none opacity-80 leading-relaxed space-y-4"><p>{selectedEmail.body}</p></div>
             </>
           ) : <div className="h-full flex items-center justify-center opacity-10 text-xl font-black uppercase tracking-widest">Select a Message</div>}
        </div>
      </div>

      {/* Compose Modal */}
      {isComposing && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in p-4">
           <div className={`w-full max-w-2xl rounded-[2.5rem] shadow-2xl border overflow-hidden animate-scale-up ${theme === 'dark' ? 'glass-dark border-white/10' : 'glass border-black/10'}`}>
              <div className="p-6 border-b flex justify-between items-center">
                 <h2 className="text-xl font-black">New Message</h2>
                 <button onClick={() => setIsComposing(false)} className="p-2 rounded-full hover:bg-black/5 opacity-40 hover:opacity-100"><X size={20} /></button>
              </div>
              <form onSubmit={handleSend} className="p-8 space-y-4">
                 <input type="text" placeholder="To" className="w-full bg-black/5 p-3 rounded-xl border border-black/5 outline-none font-bold text-sm" value={newEmail.to} onChange={e => setNewEmail({...newEmail, to: e.target.value})} required />
                 <input type="text" placeholder="Subject" className="w-full bg-black/5 p-3 rounded-xl border border-black/5 outline-none font-bold text-sm" value={newEmail.subject} onChange={e => setNewEmail({...newEmail, subject: e.target.value})} required />
                 <textarea placeholder="Message body..." className="w-full bg-black/5 p-3 rounded-xl border border-black/5 outline-none font-medium text-sm h-48 resize-none" value={newEmail.body} onChange={e => setNewEmail({...newEmail, body: e.target.value})} required />
                 <div className="flex justify-end pt-4">
                    <button type="submit" className="px-8 py-3 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs flex items-center gap-3 shadow-xl shadow-blue-600/30 hover:brightness-110 active:scale-95 transition-all">Send Message <SendHorizonal size={16} /></button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default MailApp;
