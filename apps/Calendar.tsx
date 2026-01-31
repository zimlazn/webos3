
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Mail, Clock, MapPin, Plus } from 'lucide-react';

type ViewMode = 'Day' | 'Week' | 'Month' | 'Year';

const Calendar: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const [view, setView] = useState<ViewMode>('Year');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const months = [
    'January', 'February', 'March', 'April', 
    'May', 'June', 'July', 'August', 
    'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const handlePrev = () => {
    const d = new Date(currentDate);
    if (view === 'Year') d.setFullYear(d.getFullYear() - 1);
    else if (view === 'Month') d.setMonth(d.getMonth() - 1);
    else if (view === 'Week') d.setDate(d.getDate() - 7);
    else d.setDate(d.getDate() - 1);
    setCurrentDate(d);
  };

  const handleNext = () => {
    const d = new Date(currentDate);
    if (view === 'Year') d.setFullYear(d.getFullYear() + 1);
    else if (view === 'Month') d.setMonth(d.getMonth() + 1);
    else if (view === 'Week') d.setDate(d.getDate() + 7);
    else d.setDate(d.getDate() + 1);
    setCurrentDate(d);
  };

  const handleToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDate(today);
  };

  const isToday = (day: number, month: number, year: number) => {
    const today = new Date();
    return day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
  };

  const isSelected = (day: number, month: number, year: number) => {
    return day === selectedDate.getDate() && month === selectedDate.getMonth() && year === selectedDate.getFullYear();
  };

  // --- RENDERS ---

  const RenderYear = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12 py-6">
      {months.map((m, monthIdx) => (
        <div key={m} className="group animate-fade-in cursor-pointer flex flex-col items-center sm:items-start" onClick={() => {
          const newDate = new Date(currentDate);
          newDate.setMonth(monthIdx);
          setCurrentDate(newDate);
          setView('Month');
        }}>
          <h3 className={`text-xl font-black tracking-tight mb-3 transition-colors ${monthIdx === 5 && currentDate.getFullYear() === 2025 ? 'text-red-500' : theme === 'dark' ? 'text-white' : 'text-black'}`}>
            {m}
          </h3>
          <div className="grid grid-cols-7 gap-y-1 gap-x-1 text-[9px] text-center font-bold">
            {daysOfWeek.map(d => (
              <div key={d} className="opacity-30 pb-1">{d}</div>
            ))}
            {Array.from({ length: getFirstDayOfMonth(currentDate.getFullYear(), monthIdx) }).map((_, i) => (
              <div key={`empty-${i}`} className="h-5 w-5" />
            ))}
            {Array.from({ length: getDaysInMonth(currentDate.getFullYear(), monthIdx) }, (_, i) => {
              const day = i + 1;
              const today = isToday(day, monthIdx, currentDate.getFullYear());
              return (
                <div 
                  key={i} 
                  className={`h-5 w-5 flex items-center justify-center rounded-full transition-all text-[8px]
                    ${today ? 'bg-red-500 text-white shadow-lg shadow-red-500/30' : theme === 'dark' ? 'text-white/60 hover:text-white' : 'text-black/60 hover:text-black'}`}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  const RenderMonth = () => {
    const month = currentDate.getMonth();
    const year = currentDate.getFullYear();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    
    return (
      <div className="flex-1 flex flex-col py-4 animate-fade-in">
        <div className={`grid grid-cols-7 border-t border-l rounded-2xl overflow-hidden shadow-xl ${theme === 'dark' ? 'border-white/10' : 'border-black/5'}`}>
          {daysOfWeek.map(d => (
            <div key={d} className={`h-10 flex items-center justify-center font-black uppercase tracking-widest text-[9px] border-r border-b opacity-40 ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-black/5 border-black/5'}`}>
              {d}
            </div>
          ))}
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`empty-${i}`} className={`min-h-[80px] border-r border-b opacity-20 ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-black/5 border-black/5'}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const today = isToday(day, month, year);
            const active = isSelected(day, month, year);
            return (
              <div 
                key={i} 
                onClick={() => setSelectedDate(new Date(year, month, day))}
                className={`min-h-[80px] p-2 border-r border-b cursor-pointer transition-colors relative group flex flex-col
                  ${active ? (theme === 'dark' ? 'bg-blue-600/10' : 'bg-blue-600/5') : theme === 'dark' ? 'hover:bg-white/5 border-white/5' : 'hover:bg-black/5 border-black/5'}`}
              >
                <span className={`text-[12px] font-bold h-6 w-6 flex items-center justify-center rounded-full transition-all shrink-0
                  ${today ? 'bg-red-500 text-white shadow-lg' : active ? 'text-blue-500' : 'opacity-60'}`}>
                  {day}
                </span>
                <div className="mt-1 space-y-0.5 overflow-hidden">
                    {(day % 4 === 0) && (
                        <div className="bg-blue-500/20 text-blue-500 text-[8px] px-1.5 py-0.5 rounded-md font-bold border border-blue-500/20 truncate">Meeting</div>
                    )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const RenderWeek = () => (
    <div className="flex-1 flex flex-col py-4 animate-fade-in overflow-hidden">
      <div className={`flex h-full border rounded-2xl overflow-x-auto custom-scrollbar shadow-xl ${theme === 'dark' ? 'border-white/10 bg-white/5 divide-white/5' : 'border-black/5 bg-black/5 divide-black/5'} divide-x`}>
        {daysOfWeek.map((dayLabel, idx) => {
          const d = new Date(currentDate);
          d.setDate(d.getDate() - d.getDay() + idx);
          const isT = isToday(d.getDate(), d.getMonth(), d.getFullYear());
          return (
            <div key={idx} className="flex-1 min-w-[120px] flex flex-col h-full">
              <div className={`p-3 text-center border-b ${theme === 'dark' ? 'border-white/5' : 'border-black/5'} ${isT ? 'bg-red-500/10' : ''}`}>
                <p className="text-[9px] font-black uppercase tracking-widest opacity-40">{dayLabel}</p>
                <p className={`text-xl font-black ${isT ? 'text-red-500' : ''}`}>{d.getDate()}</p>
              </div>
              <div className="flex-1 relative overflow-y-auto custom-scrollbar">
                {Array.from({ length: 24 }).map((_, hour) => (
                  <div key={hour} className={`h-16 border-b px-2 py-1 text-[8px] font-bold opacity-20 ${theme === 'dark' ? 'border-white/5' : 'border-black/5'}`}>
                    {hour}:00
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const RenderDay = () => (
    <div className="flex-1 flex flex-col py-4 animate-fade-in overflow-hidden w-full max-w-4xl mx-auto">
      <div className={`p-6 border rounded-[2rem] shadow-xl flex flex-col h-full ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-black/5'}`}>
        <div className="flex items-center justify-between mb-6">
           <div className="min-w-0">
             <h2 className="text-3xl font-black tracking-tighter truncate">{currentDate.getDate()} {months[currentDate.getMonth()]}</h2>
             <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-30">{daysOfWeek[currentDate.getDay()]} Daily Agenda</p>
           </div>
           <button className="p-2.5 rounded-full bg-red-500 text-white shadow-lg active:scale-95 transition-transform shrink-0 ml-4">
              <Plus size={20} />
           </button>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-4">
           {[ { time: '09:00', title: 'Strategy Sync', color: 'blue' }, { time: '11:00', title: 'Client Review', color: 'purple' } ].map((ev, i) => (
             <div key={i} className="flex gap-4 items-start">
               <div className="w-10 shrink-0 text-right text-[10px] font-black opacity-30 mt-1">{ev.time}</div>
               <div className={`flex-1 p-4 rounded-2xl border transition-all ${ev.color === 'blue' ? 'bg-blue-500/10 border-blue-500/20 text-blue-500' : 'bg-purple-500/10 border-purple-500/20 text-purple-500'}`}>
                  <h4 className="font-black text-sm">{ev.title}</h4>
                  <p className="text-[9px] font-bold opacity-60 mt-1 uppercase tracking-widest">Office Meeting Room</p>
               </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );

  const MiniCalendar = () => (
    <div className="p-4 select-none">
      <div className="flex justify-between items-center mb-4 px-1">
        <span className={`text-[12px] font-bold truncate pr-2 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
          {months[currentDate.getMonth()]} {currentDate.getFullYear()}
        </span>
        <div className="flex gap-2 shrink-0">
          <ChevronLeft size={14} className="opacity-40 cursor-pointer hover:opacity-100" onClick={handlePrev} />
          <ChevronRight size={14} className="opacity-40 cursor-pointer hover:opacity-100" onClick={handleNext} />
        </div>
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center text-[9px] font-bold">
        {daysOfWeek.map(d => (
          <div key={d} className={`opacity-40 pb-1`}>{d}</div>
        ))}
        {Array.from({ length: getFirstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth()) }).map((_, i) => (
          <div key={`empty-mini-${i}`} className="h-5 w-5" />
        ))}
        {Array.from({ length: getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth()) }, (_, i) => {
          const day = i + 1;
          const isT = isToday(day, currentDate.getMonth(), currentDate.getFullYear());
          const isS = isSelected(day, currentDate.getMonth(), currentDate.getFullYear());
          return (
            <div 
              key={i} 
              onClick={() => setSelectedDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day))}
              className={`h-5 w-5 flex items-center justify-center rounded-lg transition-all cursor-pointer text-[9px]
                ${isT ? 'bg-red-500 text-white shadow-md' : isS ? 'bg-blue-500/20 text-blue-500' : theme === 'dark' ? 'hover:bg-white/10 text-white/90' : 'hover:bg-black/5 text-black/80'}`}
            >
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className={`h-full flex overflow-hidden min-w-[640px] transition-all duration-500 ${theme === 'dark' ? 'bg-[#0a0a0a]/90 text-white' : 'bg-white/60 text-black backdrop-blur-3xl'}`}>
      {/* Sidebar - Responsive Collapse */}
      <div className={`w-16 md:w-56 lg:w-64 border-r flex flex-col shrink-0 transition-all duration-300 ${theme === 'dark' ? 'bg-[#121212]/40 border-white/5' : 'bg-black/5 border-black/5'}`}>
        <div className="p-4 flex flex-col md:flex-row gap-2 md:gap-4 items-center">
          <button className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
            <CalendarIcon size={18} className="opacity-80" />
          </button>
          <button className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
            <Mail size={18} className="opacity-80" />
          </button>
        </div>
        
        <div className="px-3 md:px-5 py-2 flex flex-col gap-2 items-center md:items-stretch">
           <button 
             onClick={() => setView('Day')}
             className="w-10 h-10 md:w-full md:h-auto bg-[#ff4d4d] text-white md:py-2.5 rounded-xl text-[12px] font-bold shadow-lg shadow-red-500/20 active:scale-95 transition-all flex items-center justify-center"
           >
             <Plus size={18} className="md:hidden" />
             <span className="hidden md:inline">New Event</span>
           </button>
           <button className={`hidden md:block py-2 text-[11px] font-bold opacity-40 hover:opacity-100 transition-opacity`}>
             Replied
           </button>
        </div>

        <div className="mt-4 hidden md:block overflow-hidden">
          <MiniCalendar />
        </div>

        <div className="flex-1" />
        
        <div className="p-4 md:p-6 opacity-20 text-[8px] font-black uppercase tracking-widest text-center whitespace-nowrap">
           <span className="hidden md:inline">Icloud Connected</span>
           <span className="md:hidden">Sync</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <header className={`p-4 md:p-8 pb-2 flex flex-col sm:flex-row items-center justify-between gap-4 sticky top-0 z-20 backdrop-blur-xl`}>
          <div className="flex flex-col text-center sm:text-left">
            <h1 className="text-3xl md:text-5xl font-black tracking-tighter leading-none transition-all">
              {view === 'Year' ? currentDate.getFullYear() : months[currentDate.getMonth()]}
            </h1>
            {view !== 'Year' && (
              <p className="text-[10px] md:text-[12px] font-bold uppercase tracking-[0.3em] opacity-30 mt-1">{currentDate.getFullYear()}</p>
            )}
          </div>
          
          <div className="flex flex-col lg:flex-row items-center gap-3 md:gap-6">
            {/* View Switcher */}
            <div className={`flex p-1 rounded-xl shadow-inner overflow-hidden ${theme === 'dark' ? 'bg-white/5' : 'bg-black/5'}`}>
              {(['Day', 'Week', 'Month', 'Year'] as ViewMode[]).map(v => (
                <button 
                  key={v} 
                  onClick={() => setView(v)}
                  className={`px-3 md:px-5 py-1.5 rounded-lg text-[9px] md:text-[10px] font-black uppercase tracking-widest transition-all 
                    ${view === v 
                      ? theme === 'dark' ? 'bg-white text-black shadow-md' : 'bg-white text-black shadow-sm' 
                      : 'opacity-40 hover:opacity-70'}`}
                >
                  {v}
                </button>
              ))}
            </div>
            
            {/* Navigation */}
            <div className="flex items-center gap-2 md:gap-3">
              <button onClick={handlePrev} className={`p-2 rounded-full transition-all active:scale-90 ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
                <ChevronLeft size={18} className="opacity-60" />
              </button>
              <button onClick={handleToday} className={`px-4 py-1.5 rounded-lg text-[9px] md:text-[10px] font-black uppercase tracking-widest border transition-all active:scale-95
                ${theme === 'dark' ? 'bg-white/5 border-white/10 hover:bg-white/10 text-white' : 'bg-white border-black/5 text-black hover:bg-gray-50'}`}>
                Today
              </button>
              <button onClick={handleNext} className={`p-2 rounded-full transition-all active:scale-90 ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
                <ChevronRight size={18} className="opacity-60" />
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto custom-scrollbar px-4 md:px-10 pb-10">
          {view === 'Year' && <RenderYear />}
          {view === 'Month' && <RenderMonth />}
          {view === 'Week' && <RenderWeek />}
          {view === 'Day' && <RenderDay />}
        </main>
      </div>
    </div>
  );
};

export default Calendar;
