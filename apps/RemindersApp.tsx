
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Calendar, Clock, LayoutGrid, Flag, Plus, 
  ChevronRight, Circle, CheckCircle2, Search, 
  Share, Info, MoreHorizontal, List as ListIcon, Trash2
} from 'lucide-react';

interface Reminder {
  id: string;
  title: string;
  completed: boolean;
  date?: string;
  listId: string;
  flagged: boolean;
}

interface ReminderList {
  id: string;
  name: string;
  color: string;
}

const REMINDERS_STORAGE_KEY = 'webos_reminders_v3';
const LISTS_STORAGE_KEY = 'webos_lists_v3';

const RemindersApp: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const [lists, setLists] = useState<ReminderList[]>([]);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [selectedListId, setSelectedListId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [newReminderTitle, setNewReminderTitle] = useState('');

  // Load data on mount
  useEffect(() => {
    const savedReminders = localStorage.getItem(REMINDERS_STORAGE_KEY);
    const savedLists = localStorage.getItem(LISTS_STORAGE_KEY);
    
    if (savedLists) {
      setLists(JSON.parse(savedLists));
    } else {
      // Default lists if empty
      const defaultLists = [
        { id: 'l1', name: 'Reminders', color: 'bg-blue-500' },
        { id: 'l2', name: 'Personal', color: 'bg-orange-500' },
        { id: 'l3', name: 'Work', color: 'bg-purple-500' }
      ];
      setLists(defaultLists);
      localStorage.setItem(LISTS_STORAGE_KEY, JSON.stringify(defaultLists));
    }

    if (savedReminders) {
      setReminders(JSON.parse(savedReminders));
    }
  }, []);

  // Save data on changes
  useEffect(() => {
    localStorage.setItem(REMINDERS_STORAGE_KEY, JSON.stringify(reminders));
  }, [reminders]);

  useEffect(() => {
    localStorage.setItem(LISTS_STORAGE_KEY, JSON.stringify(lists));
  }, [lists]);

  const activeListName = useMemo(() => {
    if (selectedListId === 'all') return 'All';
    if (selectedListId === 'today') return 'Today';
    if (selectedListId === 'scheduled') return 'Scheduled';
    if (selectedListId === 'flagged') return 'Flagged';
    return lists.find(l => l.id === selectedListId)?.name || 'Reminders';
  }, [selectedListId, lists]);

  const filteredReminders = useMemo(() => {
    let base = reminders;
    
    if (searchQuery) {
      base = base.filter(r => r.title.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    if (selectedListId === 'all') return base;
    if (selectedListId === 'today') {
      // For this demo, 'today' logic is simple: has a date string or we can just mock it.
      // In a real app, we'd check against Date.now()
      return base.filter(r => !!r.date); 
    }
    if (selectedListId === 'scheduled') return base.filter(r => !!r.date);
    if (selectedListId === 'flagged') return base.filter(r => r.flagged);
    
    return base.filter(r => r.listId === selectedListId);
  }, [reminders, selectedListId, searchQuery]);

  const toggleReminder = (id: string) => {
    setReminders(prev => prev.map(r => r.id === id ? { ...r, completed: !r.completed } : r));
  };

  const deleteReminder = (id: string) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  const handleAddReminder = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newReminderTitle.trim()) return;

    const newListId = (selectedListId === 'all' || selectedListId === 'today' || selectedListId === 'scheduled' || selectedListId === 'flagged') 
      ? (lists[0]?.id || 'l1') 
      : selectedListId;

    const newRem: Reminder = {
      id: Math.random().toString(36).substr(2, 9),
      title: newReminderTitle,
      completed: false,
      listId: newListId,
      flagged: false,
      date: selectedListId === 'today' ? 'Today' : undefined
    };

    setReminders([newRem, ...reminders]);
    setNewReminderTitle('');
  };

  const handleAddList = () => {
    const name = prompt('Enter list name:');
    if (!name) return;
    const colors = ['bg-blue-500', 'bg-red-500', 'bg-orange-500', 'bg-green-500', 'bg-purple-500', 'bg-pink-500'];
    const newList: ReminderList = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
    setLists([...lists, newList]);
  };

  const handleDeleteList = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Delete this list and all its reminders?')) return;
    setLists(lists.filter(l => l.id !== id));
    setReminders(reminders.filter(r => r.listId !== id));
    if (selectedListId === id) setSelectedListId('all');
  };

  const Tile = ({ icon: Icon, label, id, color }: any) => {
    const count = useMemo(() => {
      if (id === 'all') return reminders.filter(r => !r.completed).length;
      if (id === 'today') return reminders.filter(r => !r.completed && r.date === 'Today').length;
      if (id === 'scheduled') return reminders.filter(r => !r.completed && !!r.date).length;
      if (id === 'flagged') return reminders.filter(r => !r.completed && r.flagged).length;
      return 0;
    }, [reminders, id]);

    return (
      <button 
        onClick={() => setSelectedListId(id)}
        className={`p-3 rounded-xl flex flex-col justify-between h-20 border shadow-sm transition-all active:scale-95 text-left ${selectedListId === id ? 'ring-2 ring-blue-500' : ''} ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-white border-black/5'}`}
      >
        <div className="flex justify-between items-start">
          <div className={`p-1.5 rounded-full ${color} text-white`}>
            <Icon size={16} />
          </div>
          <span className="text-xl font-black">{count}</span>
        </div>
        <span className="text-[11px] font-bold opacity-40 uppercase tracking-widest">{label}</span>
      </button>
    );
  };

  const incompleteReminders = filteredReminders.filter(r => !r.completed);
  const completedReminders = filteredReminders.filter(r => r.completed);

  return (
    <div className={`h-full flex overflow-hidden ${theme === 'dark' ? 'bg-[#1e1e1e] text-white' : 'bg-[#efeff4] text-black'}`}>
      {/* Sidebar */}
      <div className={`w-64 border-r flex flex-col p-4 gap-6 shrink-0 ${theme === 'dark' ? 'bg-black/10 border-white/5' : 'bg-black/5 border-black/5'}`}>
        <div className="grid grid-cols-2 gap-3">
           <Tile icon={Calendar} label="Today" id="today" color="bg-blue-500" />
           <Tile icon={Clock} label="Scheduled" id="scheduled" color="bg-red-400" />
           <Tile icon={LayoutGrid} label="All" id="all" color="bg-gray-700" />
           <Tile icon={Flag} label="Flagged" id="flagged" color="bg-orange-400" />
        </div>

        <section className="flex-1 overflow-y-auto no-scrollbar">
          <h3 className="px-2 mb-2 text-[10px] font-black uppercase tracking-widest opacity-30">My Lists</h3>
          <div className="space-y-0.5">
            {lists.map(list => (
              <button 
                key={list.id}
                onClick={() => setSelectedListId(list.id)}
                className={`w-full group flex items-center justify-between px-3 py-2 rounded-lg text-[13px] font-medium transition-all ${selectedListId === list.id ? 'bg-blue-600 text-white shadow-md' : 'hover:bg-black/5'}`}
              >
                <div className="flex items-center gap-3">
                   <div className={`w-5 h-5 rounded-full flex items-center justify-center ${list.color}`}>
                      <ListIcon size={10} className="text-white" />
                   </div>
                   <span className="truncate max-w-[120px]">{list.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[11px] ${selectedListId === list.id ? 'opacity-80' : 'opacity-40'}`}>
                    {reminders.filter(r => r.listId === list.id && !r.completed).length}
                  </span>
                  <Trash2 
                    size={12} 
                    className="opacity-0 group-hover:opacity-40 hover:opacity-100 hover:text-red-500 transition-all"
                    onClick={(e) => handleDeleteList(list.id, e)}
                  />
                </div>
              </button>
            ))}
          </div>
        </section>

        <button 
          onClick={handleAddList}
          className="flex items-center gap-2 px-2 py-2 text-blue-500 hover:bg-black/5 rounded-lg transition-all text-[13px] font-bold"
        >
           <Plus size={18} /> Add List
        </button>
      </div>

      {/* Main Panel */}
      <div className={`flex-1 flex flex-col ${theme === 'dark' ? 'bg-transparent' : 'bg-white'}`}>
        {/* Header Bar */}
        <div className="h-14 flex items-center justify-end px-6 gap-5">
           <button className="opacity-40 hover:opacity-100"><Share size={18} /></button>
           <button onClick={() => document.getElementById('new-reminder-input')?.focus()} className="opacity-40 hover:opacity-100"><Plus size={20} /></button>
           <button className="opacity-40 hover:opacity-100"><Info size={18} /></button>
           <div className={`flex items-center gap-2 px-3 py-1 rounded-lg border transition-all ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`}>
              <Search size={14} className="opacity-30" />
              <input 
                type="text" 
                placeholder="Search" 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="bg-transparent outline-none text-[12px] w-24 focus:w-48 transition-all" 
              />
           </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar px-12 py-6 animate-fade-in" key={selectedListId}>
           <div className="flex items-center justify-between mb-8">
              <h1 className="text-4xl font-black text-blue-600 tracking-tight">{activeListName}</h1>
              <span className="text-5xl font-black text-blue-600 opacity-20">{incompleteReminders.length}</span>
           </div>

           <div className="flex items-center gap-4 text-[12px] font-bold opacity-40 border-b pb-4 mb-4">
              <span>{completedReminders.length} Completed</span>
              <button 
                onClick={() => setReminders(reminders.filter(r => !(r.completed && (selectedListId === 'all' || r.listId === selectedListId))))}
                className="hover:text-blue-500"
              >
                Clear
              </button>
           </div>

           <div className="space-y-1">
              {incompleteReminders.map(reminder => (
                <div key={reminder.id} className="group flex items-start gap-4 py-2 hover:bg-black/5 -mx-4 px-4 rounded-xl transition-all cursor-pointer">
                   <button 
                    onClick={() => toggleReminder(reminder.id)}
                    className="mt-1 opacity-20 hover:opacity-100 text-gray-500 hover:text-blue-500 transition-all"
                   >
                      <Circle size={20} />
                   </button>
                   <div className="flex-1" onClick={() => toggleReminder(reminder.id)}>
                      <p className="text-[14px] font-semibold">{reminder.title}</p>
                      {reminder.date && <p className="text-[11px] text-red-500 font-bold mt-0.5">{reminder.date}</p>}
                   </div>
                   <button 
                    onClick={() => deleteReminder(reminder.id)}
                    className="opacity-0 group-hover:opacity-40 hover:opacity-100 text-red-500 p-1"
                   >
                     <Trash2 size={16} />
                   </button>
                </div>
              ))}
              
              <form onSubmit={handleAddReminder} className="flex items-center gap-4 py-4 -mx-4 px-4">
                 <Circle size={20} className="opacity-10" />
                 <input 
                    id="new-reminder-input"
                    type="text" 
                    placeholder="New Reminder"
                    value={newReminderTitle}
                    onChange={e => setNewReminderTitle(e.target.value)}
                    className={`flex-1 bg-transparent border-none outline-none text-[14px] font-semibold placeholder:opacity-20 ${theme === 'dark' ? 'text-white' : 'text-black'}`}
                 />
                 <button type="submit" className="hidden" />
              </form>
           </div>

           {completedReminders.length > 0 && (
             <div className="mt-10 opacity-40">
                <h3 className="text-[11px] font-black uppercase tracking-widest mb-4">Completed</h3>
                <div className="space-y-1">
                  {completedReminders.map(reminder => (
                    <div key={reminder.id} className="flex items-start gap-4 py-2 -mx-4 px-4">
                       <button 
                        onClick={() => toggleReminder(reminder.id)}
                        className="mt-1 text-blue-500"
                       >
                          <CheckCircle2 size={20} />
                       </button>
                       <div className="flex-1">
                          <p className="text-[14px] font-medium line-through opacity-60">{reminder.title}</p>
                       </div>
                       <button 
                        onClick={() => deleteReminder(reminder.id)}
                        className="text-red-500 opacity-20 hover:opacity-100"
                       >
                         <Trash2 size={16} />
                       </button>
                    </div>
                  ))}
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default RemindersApp;
