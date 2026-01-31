
import React, { useState, useRef, useEffect } from 'react';
import { Video, Phone, User, Search, Plus, X, Mic, MicOff, VideoOff, MoreHorizontal } from 'lucide-react';
import { Contact } from './ContactsApp';

const FaceTimeApp: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const [isCalling, setIsCalling] = useState(false);
  const [activeContact, setActiveContact] = useState<Contact | null>(null);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [search, setSearch] = useState('');
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('webos_contacts_v3');
    if (saved) {
      setContacts(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    if (isCalling) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(stream => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch(err => console.error("Camera access denied:", err));
    } else {
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(t => t.stop());
      }
    }
  }, [isCalling]);

  const handleCall = (c: Contact) => {
    setActiveContact(c);
    setIsCalling(true);
  };

  const filteredContacts = contacts.filter(c => 
    `${c.firstName} ${c.lastName}`.toLowerCase().includes(search.toLowerCase()) || 
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={`h-full flex overflow-hidden ${theme === 'dark' ? 'bg-[#1e1e1e] text-white' : 'bg-[#f5f5f7] text-black'}`}>
      <div className={`w-72 border-r flex flex-col shrink-0 ${theme === 'dark' ? 'bg-black/10 border-white/5' : 'bg-white border-black/5'}`}>
         <div className="p-6">
            <div className="flex items-center justify-between mb-6">
               <h1 className="text-2xl font-black tracking-tighter">FaceTime</h1>
               <button className="p-2 rounded-full hover:bg-black/5 opacity-40"><Plus size={20}/></button>
            </div>
            <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`}>
               <Search size={14} className="opacity-40" />
               <input type="text" placeholder="Enter name or email" className="bg-transparent outline-none text-[12px] w-full" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
         </div>
         <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
            {filteredContacts.map(c => (
              <button key={c.id} onClick={() => handleCall(c)} className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-black/5 group transition-all active:scale-95 text-left">
                 <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full ${c.avatarColor} flex items-center justify-center text-white font-black shadow-lg`}>
                        {c.firstName.charAt(0)}{c.lastName?.charAt(0)}
                    </div>
                    <div className="text-left overflow-hidden">
                        <p className="text-[13px] font-bold truncate">{c.firstName} {c.lastName}</p>
                        <p className="text-[10px] opacity-40 truncate">{c.email || c.phone}</p>
                    </div>
                 </div>
                 <Video size={16} className="opacity-0 group-hover:opacity-100 text-green-500 transition-all shrink-0" />
              </button>
            ))}
            {contacts.length === 0 && (
                <div className="p-10 text-center opacity-20 text-[10px] font-black uppercase tracking-widest">No Contacts Found</div>
            )}
         </div>
      </div>

      <div className="flex-1 relative flex flex-col items-center justify-center bg-transparent overflow-hidden">
         {isCalling && activeContact ? (
           <div className="w-full h-full flex flex-col items-center justify-center animate-fade-in bg-black relative">
              <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover opacity-60 grayscale-[0.2]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
              
              <div className="absolute top-10 text-center animate-pulse">
                 <div className={`w-24 h-24 rounded-full ${activeContact.avatarColor} mx-auto mb-4 border-4 border-white/10 shadow-2xl flex items-center justify-center text-3xl font-black text-white`}>
                    {activeContact.firstName.charAt(0)}{activeContact.lastName?.charAt(0)}
                 </div>
                 <h2 className="text-2xl font-black text-white tracking-tight">{activeContact.firstName} {activeContact.lastName}</h2>
                 <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 mt-1">Connecting FaceTime...</p>
              </div>

              <div className="absolute bottom-12 flex gap-4 px-8 py-4 rounded-[2.5rem] glass-dark border-white/10 shadow-2xl scale-110">
                 <button className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all"><MicOff size={20}/></button>
                 <button className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all"><VideoOff size={20}/></button>
                 <button onClick={() => setIsCalling(false)} className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center text-white hover:bg-red-600 shadow-xl transition-all active:scale-90"><X size={20}/></button>
                 <button className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all"><MoreHorizontal size={20}/></button>
              </div>
           </div>
         ) : (
           <div className="text-center opacity-10 flex flex-col items-center">
              <Video size={100} strokeWidth={1} />
              <h2 className="text-2xl font-black uppercase tracking-[0.3em] mt-6">FaceTime Engine</h2>
           </div>
         )}
      </div>
    </div>
  );
};

export default FaceTimeApp;
