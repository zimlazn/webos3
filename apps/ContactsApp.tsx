
import React, { useState, useEffect, useMemo } from 'react';
import { 
  User, Plus, Search, MoreHorizontal, Mail, Phone, 
  MessageSquare, Video, MapPin, Trash2, Edit3, 
  ChevronLeft, Sidebar, Share, Star
} from 'lucide-react';

export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  company: string;
  note: string;
  isFavorite: boolean;
  avatarColor: string;
}

const STORAGE_KEY = 'webos_contacts_v3';

const COLORS = [
  'bg-blue-500', 'bg-red-500', 'bg-orange-500', 
  'bg-green-500', 'bg-purple-500', 'bg-pink-500', 
  'bg-indigo-500', 'bg-teal-500', 'bg-yellow-500'
];

const DEFAULT_CONTACTS: Contact[] = [
  {
    id: 'c1',
    firstName: 'Sebastian',
    lastName: 'WebOS',
    phone: '555-0123',
    email: 'seb@webos.system',
    company: 'WebOS Labs',
    note: 'Lead Designer for Tahoe UI.',
    isFavorite: true,
    avatarColor: 'bg-blue-500'
  },
  {
    id: 'c2',
    firstName: 'Sarah',
    lastName: 'Miller',
    phone: '555-7890',
    email: 'sarah@me.com',
    company: 'Creative Studio',
    note: 'Photographer and content creator.',
    isFavorite: false,
    avatarColor: 'bg-green-500'
  }
];

const ContactsApp: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState('All Contacts');
  const [form, setForm] = useState<Partial<Contact>>({});

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setContacts(JSON.parse(saved));
    } else {
      setContacts(DEFAULT_CONTACTS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_CONTACTS));
    }
  }, []);

  useEffect(() => {
    if (contacts.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
    }
  }, [contacts]);

  const filteredContacts = useMemo(() => {
    let list = contacts;
    if (activeGroup === 'Favorites') list = list.filter(c => c.isFavorite);
    
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(c => 
        c.firstName.toLowerCase().includes(q) || 
        c.lastName.toLowerCase().includes(q) || 
        c.email.toLowerCase().includes(q)
      );
    }
    
    return [...list].sort((a, b) => a.firstName.localeCompare(b.firstName));
  }, [contacts, activeGroup, searchQuery]);

  const selectedContact = contacts.find(c => c.id === selectedId) || null;

  const handleCreate = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    const newContact: Contact = {
      id: newId,
      firstName: 'New',
      lastName: 'Contact',
      phone: '',
      email: '',
      company: '',
      note: '',
      isFavorite: false,
      avatarColor: COLORS[Math.floor(Math.random() * COLORS.length)]
    };
    setContacts([newContact, ...contacts]);
    setSelectedId(newId);
    setIsEditing(true);
    setForm(newContact);
  };

  const handleEdit = () => {
    if (!selectedContact) return;
    setForm(selectedContact);
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!selectedId) return;
    const updated = contacts.map(c => c.id === selectedId ? { ...c, ...form } : c);
    setContacts(updated as Contact[]);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (!selectedId) return;
    if (!confirm('Are you sure you want to delete this contact?')) return;
    const updated = contacts.filter(c => c.id !== selectedId);
    setContacts(updated);
    setSelectedId(null);
    setIsEditing(false);
  };

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setContacts(contacts.map(c => c.id === id ? { ...c, isFavorite: !c.isFavorite } : c));
  };

  const getInitials = (c: Contact) => {
    return `${c.firstName.charAt(0)}${(c.lastName || '').charAt(0)}`.toUpperCase();
  };

  const grouped = useMemo(() => {
    const groups: Record<string, Contact[]> = {};
    filteredContacts.forEach(c => {
      const letter = c.firstName.charAt(0).toUpperCase() || '#';
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(c);
    });
    return groups;
  }, [filteredContacts]);

  return (
    <div className={`h-full flex overflow-hidden ${theme === 'dark' ? 'bg-[#1e1e1e] text-white' : 'bg-white text-black'}`}>
      <div className={`w-52 border-r flex flex-col p-4 space-y-6 ${theme === 'dark' ? 'bg-black/10 border-white/5' : 'bg-[#f6f6f6] border-black/5'}`}>
        <div className="flex items-center justify-between px-1">
           <button className="opacity-40 hover:opacity-100"><Sidebar size={16} /></button>
           <button onClick={handleCreate} className="opacity-40 hover:opacity-100 text-blue-500"><Plus size={18} /></button>
        </div>
        <section>
          <h3 className="px-2 mb-2 text-[10px] font-black uppercase tracking-widest opacity-30">Groups</h3>
          <div className="space-y-0.5">
            {['All Contacts', 'Favorites', 'Icloud', 'Work'].map((group) => (
              <button key={group} onClick={() => setActiveGroup(group)} className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[12px] font-medium transition-all ${activeGroup === group ? 'bg-blue-600/10 text-blue-600' : 'hover:bg-black/5 opacity-80'}`}>
                <div className="flex items-center gap-2.5">
                   {group === 'Favorites' ? <Star size={14} className={activeGroup === group ? 'fill-current' : ''} /> : <User size={14} />}
                   {group}
                </div>
                <span className="opacity-40 text-[10px] font-bold">{group === 'All Contacts' ? contacts.length : group === 'Favorites' ? contacts.filter(c => c.isFavorite).length : 0}</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className={`w-72 border-r flex flex-col ${theme === 'dark' ? 'bg-black/5 border-white/5' : 'bg-white border-black/5'}`}>
        <div className="p-4 border-b"><div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`}><Search size={14} className="opacity-40" /><input type="text" placeholder="Search" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="bg-transparent outline-none text-[12px] w-full" /></div></div>
        <div className="flex-1 overflow-y-auto custom-scrollbar">
           {Object.keys(grouped).sort().map(letter => (
             <div key={letter}>
               <div className={`px-4 py-1 text-[11px] font-black uppercase tracking-widest opacity-30 ${theme === 'dark' ? 'bg-white/5' : 'bg-black/5'}`}>{letter}</div>
               {grouped[letter].map(contact => (
                 <div key={contact.id} onClick={() => { setSelectedId(contact.id); setIsEditing(false); }} className={`px-4 py-3 flex items-center gap-3 cursor-pointer transition-all border-b last:border-0 ${selectedId === contact.id ? 'bg-blue-600 text-white' : theme === 'dark' ? 'hover:bg-white/5 border-white/5' : 'hover:bg-black/5 border-black/5'}`}>
                   <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black ${contact.avatarColor} text-white shrink-0 shadow-sm`}>{getInitials(contact)}</div>
                   <div className="flex-1 min-w-0"><p className="text-[13px] font-bold truncate">{contact.firstName} {contact.lastName}</p></div>
                   {contact.isFavorite && <Star size={10} className={`fill-current ${selectedId === contact.id ? 'text-white' : 'text-blue-500'}`} />}
                 </div>
               ))}
             </div>
           ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col relative overflow-hidden">
        <div className={`h-12 border-b flex items-center justify-between px-6 shrink-0 ${theme === 'dark' ? 'border-white/5 bg-black/20' : 'bg-white border-black/5'}`}>
           <div className="flex items-center gap-4 opacity-50"><button onClick={() => selectedId && toggleFavorite(new MouseEvent('click') as any, selectedId)} className={`hover:opacity-100 ${selectedContact?.isFavorite ? 'text-blue-500 opacity-100' : ''}`}><Star size={18} className={selectedContact?.isFavorite ? 'fill-current' : ''}/></button><button onClick={handleEdit} className="hover:opacity-100"><Edit3 size={18} /></button><button onClick={handleDelete} className="hover:text-red-500 hover:opacity-100"><Trash2 size={18} /></button></div>
           <div className="flex items-center gap-4"><button className="opacity-40 hover:opacity-100"><Share size={18} /></button></div>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar p-10 animate-fade-in" key={selectedId || 'none'}>
           {selectedContact ? (
             <div className="max-w-xl mx-auto w-full">
                {isEditing ? (
                  <div className="space-y-6 animate-fade-in">
                    <div className="flex flex-col items-center mb-8"><div className={`w-24 h-24 rounded-full flex items-center justify-center text-3xl font-black ${selectedContact.avatarColor} text-white shadow-2xl mb-4`}>{getInitials(selectedContact)}</div></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1"><label className="text-[10px] font-black uppercase tracking-widest opacity-40 ml-1">First Name</label><input className={`w-full p-3 rounded-xl border outline-none ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`} value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} /></div>
                      <div className="space-y-1"><label className="text-[10px] font-black uppercase tracking-widest opacity-40 ml-1">Last Name</label><input className={`w-full p-3 rounded-xl border outline-none ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`} value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} /></div>
                    </div>
                    <div className="space-y-1"><label className="text-[10px] font-black uppercase tracking-widest opacity-40 ml-1">Company</label><input className={`w-full p-3 rounded-xl border outline-none ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`} value={form.company} onChange={e => setForm({...form, company: e.target.value})} /></div>
                    <div className="space-y-1"><label className="text-[10px] font-black uppercase tracking-widest opacity-40 ml-1">Phone</label><input className={`w-full p-3 rounded-xl border outline-none ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`} value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} /></div>
                    <div className="space-y-1"><label className="text-[10px] font-black uppercase tracking-widest opacity-40 ml-1">Email</label><input className={`w-full p-3 rounded-xl border outline-none ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`} value={form.email} onChange={e => setForm({...form, email: e.target.value})} /></div>
                    <div className="flex gap-3 pt-4"><button onClick={handleSave} className="flex-1 py-3 bg-blue-600 text-white rounded-xl text-[12px] font-black uppercase tracking-widest shadow-xl shadow-blue-600/20 active:scale-95 transition-all">Save Contact</button><button onClick={() => setIsEditing(false)} className={`flex-1 py-3 rounded-xl text-[12px] font-black uppercase tracking-widest border transition-all active:scale-95 ${theme === 'dark' ? 'border-white/10 hover:bg-white/5' : 'border-black/5 hover:bg-black/5'}`}>Cancel</button></div>
                  </div>
                ) : (
                  <div className="animate-fade-in">
                    <div className="flex flex-col items-center mb-12"><div className={`w-32 h-32 rounded-full flex items-center justify-center text-4xl font-black ${selectedContact.avatarColor} text-white shadow-2xl mb-6`}>{getInitials(selectedContact)}</div><h1 className="text-4xl font-black tracking-tight">{selectedContact.firstName} {selectedContact.lastName}</h1>{selectedContact.company && <p className="text-[12px] font-bold opacity-40 uppercase tracking-widest mt-1">{selectedContact.company}</p>}<div className="flex gap-4 mt-8"><button className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-90 ${theme === 'dark' ? 'bg-white/10' : 'bg-black/5 text-blue-600'}`}><MessageSquare size={20} /></button><button className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-90 ${theme === 'dark' ? 'bg-white/10' : 'bg-black/5 text-blue-600'}`}><Phone size={20} /></button><button className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-90 ${theme === 'dark' ? 'bg-white/10' : 'bg-black/5 text-blue-600'}`}><Video size={20} /></button><button className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-90 ${theme === 'dark' ? 'bg-white/10' : 'bg-black/5 text-blue-600'}`}><Mail size={20} /></button></div></div>
                    <div className={`rounded-3xl border p-6 space-y-6 ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white shadow-xl shadow-black/5 border-black/5'}`}>
                       {selectedContact.phone && (<div className="flex items-center gap-4"><div className="p-2 rounded-lg opacity-20"><Phone size={16} /></div><div><p className="text-[11px] font-black uppercase tracking-widest opacity-30">Phone</p><p className="text-[14px] font-bold text-blue-500">{selectedContact.phone}</p></div></div>)}
                       {selectedContact.email && (<div className="flex items-center gap-4 border-t pt-6 border-current opacity-10"><div className="p-2 rounded-lg"><Mail size={16} /></div><div><p className="text-[11px] font-black uppercase tracking-widest opacity-30">Email</p><p className="text-[14px] font-bold text-blue-500">{selectedContact.email}</p></div></div>)}
                       {selectedContact.note && (<div className="flex items-center gap-4 border-t pt-6 border-current opacity-10"><div className="p-2 rounded-lg"><MapPin size={16} /></div><div><p className="text-[11px] font-black uppercase tracking-widest opacity-30">Notes</p><p className="text-[14px] font-medium opacity-60 leading-relaxed">{selectedContact.note}</p></div></div>)}
                    </div>
                  </div>
                )}
             </div>
           ) : (<div className="h-full flex flex-col items-center justify-center opacity-10"><User size={80} strokeWidth={1} /><p className="text-xl font-black uppercase tracking-[0.3em] mt-4">Select a Contact</p></div>)}
        </div>
      </div>
    </div>
  );
};

export default ContactsApp;
