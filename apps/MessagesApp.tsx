
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Search, SquarePen, Smile, Image as ImageIcon, Mic, Send, MoreHorizontal, User, UserCircle, X } from 'lucide-react';
import { Contact } from './ContactsApp';

interface ChatMessage {
  id: string;
  text: string;
  sender: 'me' | 'them';
  timestamp: string;
}

interface Conversation {
  id: string;
  contactId: string; // Linking to contact
  lastMessage: string;
  messages: ChatMessage[];
}

const STORAGE_KEY = 'webos_messages_v3';

const MessagesApp: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [showPicker, setShowPicker] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load Contacts and Conversations
  useEffect(() => {
    const savedContacts = localStorage.getItem('webos_contacts_v3');
    const contactList: Contact[] = savedContacts ? JSON.parse(savedContacts) : [];
    setContacts(contactList);

    const savedMsgs = localStorage.getItem(STORAGE_KEY);
    if (savedMsgs) {
      const parsed = JSON.parse(savedMsgs);
      setConversations(parsed);
      if (parsed.length > 0) setSelectedChatId(parsed[0].id);
    } else if (contactList.length > 0) {
      // Seed initial conversation from first contact
      const initial: Conversation = {
        id: 'conv1',
        contactId: contactList[0].id,
        lastMessage: 'The Tahoe UI looks amazing!',
        messages: [
          { id: 'm1', text: 'Hey, did you see the new WebOS update?', sender: 'them', timestamp: '10:30 AM' },
          { id: 'm2', text: 'The Tahoe UI looks amazing!', sender: 'them', timestamp: '10:31 AM' }
        ]
      };
      setConversations([initial]);
      setSelectedChatId('conv1');
    }
  }, []);

  useEffect(() => {
    if (conversations.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
    }
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversations, selectedChatId]);

  const activeChat = conversations.find(c => c.id === selectedChatId) || null;
  
  const getContactForConversation = (conv: Conversation) => {
    return contacts.find(c => c.id === conv.contactId) || {
      id: 'unknown',
      firstName: 'Unknown',
      lastName: '',
      avatarColor: 'bg-gray-500',
      email: '',
      phone: ''
    } as Partial<Contact>;
  };

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim() || !selectedChatId) return;

    const newMessage: ChatMessage = {
      id: Math.random().toString(36).substr(2, 9),
      text: inputValue,
      sender: 'me',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setConversations(prev => prev.map(c => {
      if (c.id === selectedChatId) {
        return { ...c, lastMessage: inputValue, messages: [...c.messages, newMessage] };
      }
      return c;
    }));
    setInputValue('');

    // Simulated reply
    setTimeout(() => {
      const reply: ChatMessage = {
        id: Math.random().toString(36).substr(2, 9),
        text: "Got it! Working on it now. 👍",
        sender: 'them',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setConversations(p => p.map(c => c.id === selectedChatId ? { ...c, lastMessage: reply.text, messages: [...c.messages, reply] } : c));
    }, 1500);
  };

  const startNewConversation = (contact: Contact) => {
    const existing = conversations.find(c => c.contactId === contact.id);
    if (existing) {
      setSelectedChatId(existing.id);
    } else {
      const newConv: Conversation = {
        id: Math.random().toString(36).substr(2, 9),
        contactId: contact.id,
        lastMessage: 'Conversation started',
        messages: []
      };
      setConversations([newConv, ...conversations]);
      setSelectedChatId(newConv.id);
    }
    setShowPicker(false);
  };

  return (
    <div className={`h-full flex overflow-hidden relative ${theme === 'dark' ? 'bg-[#1e1e1e] text-white' : 'bg-white text-black'}`}>
      {/* Conversations List */}
      <div className={`w-72 border-r flex flex-col shrink-0 ${theme === 'dark' ? 'bg-black/10 border-white/5' : 'bg-[#f6f6f6] border-black/5'}`}>
        <div className="p-4 flex items-center justify-between">
           <button className="opacity-40 hover:opacity-100 transition-all"><MoreHorizontal size={18}/></button>
           <h2 className="text-sm font-black uppercase tracking-widest opacity-40">Messages</h2>
           <button onClick={() => setShowPicker(true)} className="text-blue-500 hover:scale-110 transition-transform"><SquarePen size={18}/></button>
        </div>
        <div className="px-4 mb-4">
           <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`}>
              <Search size={14} className="opacity-40" />
              <input type="text" placeholder="Search" className="bg-transparent outline-none text-[12px] w-full" />
           </div>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar">
           {conversations.map(c => {
             const contact = getContactForConversation(c);
             return (
                <div key={c.id} onClick={() => setSelectedChatId(c.id)} className={`px-4 py-3 flex items-center gap-3 cursor-pointer transition-all ${selectedChatId === c.id ? 'bg-blue-600 text-white' : theme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-black/5'}`}>
                    <div className={`w-12 h-12 rounded-full ${contact.avatarColor} flex items-center justify-center text-white font-black shadow-lg shrink-0`}>
                        {contact.firstName?.charAt(0)}{(contact.lastName || '').charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-0.5">
                        <span className="text-[13px] font-bold truncate">{contact.firstName} {contact.lastName}</span>
                        <span className={`text-[10px] ${selectedChatId === c.id ? 'opacity-80' : 'opacity-40'}`}>10:31 AM</span>
                    </div>
                    <p className={`text-[11px] truncate ${selectedChatId === c.id ? 'opacity-90' : 'opacity-40'}`}>{c.lastMessage}</p>
                    </div>
                </div>
             );
           })}
        </div>
      </div>

      {/* Chat Pane */}
      <div className="flex-1 flex flex-col relative">
        {activeChat ? (
          <>
            <div className={`h-12 border-b flex items-center justify-between px-6 shrink-0 ${theme === 'dark' ? 'bg-black/20 border-white/5' : 'bg-white/80 border-black/5'}`}>
               <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full ${getContactForConversation(activeChat).avatarColor} flex items-center justify-center text-[10px] font-black text-white shadow-lg overflow-hidden`}>
                     {getContactForConversation(activeChat).firstName?.charAt(0)}
                  </div>
                  <h3 className="text-[13px] font-bold">{getContactForConversation(activeChat).firstName} {getContactForConversation(activeChat).lastName}</h3>
               </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
               {activeChat.messages.map(msg => (
                 <div key={msg.id} className={`flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}>
                    <div className={`max-w-[70%] px-4 py-2 rounded-2xl text-[13px] font-medium shadow-sm transition-all ${msg.sender === 'me' ? 'bg-blue-600 text-white rounded-br-sm' : theme === 'dark' ? 'bg-white/10 text-white rounded-bl-sm border border-white/5' : 'bg-black/5 text-black rounded-bl-sm'}`}>
                       {msg.text}
                    </div>
                    <span className="text-[9px] font-bold opacity-30 mt-1 uppercase tracking-widest">{msg.timestamp}</span>
                 </div>
               ))}
               <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t">
               <form onSubmit={handleSend} className={`flex items-center gap-2 px-4 py-2 rounded-[1.5rem] border transition-all ${theme === 'dark' ? 'bg-white/5 border-white/10 focus-within:bg-white/10' : 'bg-black/5 border-black/5 focus-within:bg-white focus-within:shadow-xl'}`}>
                  <button type="button" className="opacity-40 hover:opacity-100"><ImageIcon size={18}/></button>
                  <button type="button" className="opacity-40 hover:opacity-100"><Smile size={18}/></button>
                  <input type="text" placeholder="iMessage" className="flex-1 bg-transparent border-none outline-none text-[13px] py-1" value={inputValue} onChange={e => setInputValue(e.target.value)} />
                  <button type="button" className="opacity-40 hover:opacity-100"><Mic size={18}/></button>
                  <button type="submit" disabled={!inputValue.trim()} className={`p-1.5 rounded-full bg-blue-600 text-white transition-all ${!inputValue.trim() ? 'opacity-20 scale-90' : 'opacity-100 hover:scale-110 active:scale-95 shadow-lg shadow-blue-500/20'}`}><Send size={14} fill="currentColor" /></button>
               </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center opacity-10">
             <UserCircle size={80} strokeWidth={1} />
             <p className="text-xl font-black uppercase tracking-[0.3em] mt-4">Select a Chat</p>
          </div>
        )}
      </div>

      {/* New Message Picker Modal */}
      {showPicker && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/40 backdrop-blur-md animate-fade-in">
           <div className={`w-96 rounded-[2.5rem] shadow-2xl border overflow-hidden p-8 ${theme === 'dark' ? 'glass-dark border-white/10' : 'glass border-black/10'}`}>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-black">New Message</h3>
                <button onClick={() => setShowPicker(false)} className="opacity-40 hover:opacity-100"><X size={20}/></button>
              </div>
              <div className="space-y-2 overflow-y-auto max-h-[300px] custom-scrollbar">
                {contacts.map(c => (
                   <button key={c.id} onClick={() => startNewConversation(c)} className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
                      <div className={`w-10 h-10 rounded-full ${c.avatarColor} flex items-center justify-center text-white font-black`}>{c.firstName.charAt(0)}</div>
                      <div className="text-left"><p className="text-sm font-bold">{c.firstName} {c.lastName}</p><p className="text-[10px] opacity-40">{c.email || c.phone}</p></div>
                   </button>
                ))}
                {contacts.length === 0 && (
                    <p className="text-center py-10 opacity-20 text-xs font-black uppercase tracking-widest">No Contacts Available</p>
                )}
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default MessagesApp;
