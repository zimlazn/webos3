
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  Play, Pause, Music as MusicIcon, Tv, Mic, Search, Share, 
  MoreHorizontal, Heart, SkipBack, SkipForward, Volume2, 
  Maximize2, List as ListIcon, Radio, VolumeX, Shuffle, Repeat
} from 'lucide-react';

const TRACK_DATA = [
  { title: "33x", url: "https://audio.jukehost.co.uk/8S1Llgu8omoOq6gHWpcz4CjHjK9xlQkH" },
  { title: "505", url: "https://audio.jukehost.co.uk/cqvhxZZnLnHdMIIlC3DIXtSz9gtUobKV" },
  { title: "7 Years", url: "https://audio.jukehost.co.uk/rWbqHi0btWb0xQ66vdtwl8sHQ3y8ZQcP" },
  { title: "AMAZING", url: "https://audio.jukehost.co.uk/OPYTLIdtZuoZfxTHn9WNzmsB1sCdlxm3" },
  { title: "Creep", url: "https://audio.jukehost.co.uk/Vslu0qTojYMuHsIGDpaZlHPauSyIK9VG" },
  { title: "Cry", url: "https://audio.jukehost.co.uk/smdEu1jNKj9eOZCr05ANHcb2zpCSFwKN" },
  { title: "Deslocado", url: "https://audio.jukehost.co.uk/1xcg28eOjQSy2ZXueIuem75motk9bs9H" },
  { title: "disarankan di bandung", url: "https://audio.jukehost.co.uk/Z715v5XmRpFn0zfxm6GBVI3rqE9GtPkj" },
  { title: "End of Beginning", url: "https://audio.jukehost.co.uk/DIs98BhZPG5E7bOuEsz8wXkHlRSwhF13" },
  { title: "From The Start", url: "https://audio.jukehost.co.uk/vcGfNkjwMfu8iaFFDA20mgLXKnSS9H4o" },
  { title: "I Love You So", url: "https://audio.jukehost.co.uk/u5Hp9e0ngaQhsFVAI65INajKlC7TbJ9y" },
  { title: "Iris", url: "https://audio.jukehost.co.uk/muCy2P7z7EN4QHVekUUoyxWtEhT6iZcb" },
  { title: "Kasih Aba Aba", url: "https://audio.jukehost.co.uk/SHkeq6iFMJKNk7rimsbCRe6PaX3OSAXZ" },
  { title: "Last Christmas", url: "https://audio.jukehost.co.uk/4ruLyPdUCgAGRRyFU5OEopRHXxYVabV1" },
  { title: "Last Night on Earth", url: "https://audio.jukehost.co.uk/KusDA2Y1AHSq3hIEmZWGEHJrISM5fu5c" },
  { title: "Line Without a Hook", url: "https://audio.jukehost.co.uk/5t3LP5cKk3CW3YzihVlqtTqlLdQTIgc4" },
  { title: "mejikuhibiniu", url: "https://audio.jukehost.co.uk/YsWsd6iyqBJZdBRretq9DGdbgOpvzoYk" },
  { title: "Mind Over Matter", url: "https://audio.jukehost.co.uk/uS2PQcfZkglMiVVttwAqkNSpo9rY2bKA" },
  { title: "Multo", url: "https://audio.jukehost.co.uk/uOh3nXDQDQ0SZwMnkxerIfWVztcgJt4o" },
  { title: "My Love Mine All Mine", url: "https://audio.jukehost.co.uk/mGAbtQFyzeklSnesgow3dE15yoy8q7BB" },
  { title: "Notion", url: "https://audio.jukehost.co.uk/PhpPTPQlqDe3ZWx7wP8tJL4rBbJvFgTk" },
  { title: "Oh! Asmara", url: "https://audio.jukehost.co.uk/sLsVIvBSoq7nJB1ASSlvr3m9bEGv0ksB" },
  { title: "Pasilyo", url: "https://audio.jukehost.co.uk/VzFP6Tgi3ehS1VbtG5GdjOG4PufLum4j" },
  { title: "Sedia Aku Sebelum Hujan", url: "https://audio.jukehost.co.uk/ourFEq4F4bouXKAX4gizK3TUTuf5cVBE" },
  { title: "Someone You Loved", url: "https://audio.jukehost.co.uk/HMMzLYAeLardYYnLxJrSlJm37TfDc4im" },
  { title: "Sunflower", url: "https://audio.jukehost.co.uk/10qiur8yI286n92Lz2dvTX3JHq2N83lQ" },
  { title: "TABOLA BALE", url: "https://audio.jukehost.co.uk/1iIp83KZHb07a9uH6oSH8iwapqrY0ddf" },
  { title: "Tek It", url: "https://audio.jukehost.co.uk/671xrJzTWgLvV1mdNBnV35gMp5M27OqO" },
  { title: "THE SHADE", url: "https://audio.jukehost.co.uk/L7moaEVgYpIMMUbWRsFVZeUIEwDyGM9e" },
  { title: "There Is a Light That Never Goes Out - 2011 Remaster", url: "https://audio.jukehost.co.uk/T3IT0IM0CcxJsOUzsUrL3Nxst0gnguPo" },
  { title: "Tujuh Belas", url: "https://audio.jukehost.co.uk/kAhBzQI6m3gbJcTkTW1lfjO58w3GkZAB" },
  { title: "Wi$h Li$t", url: "https://audio.jukehost.co.uk/Zol9XWltTPE3UK5EKWID4cXn7OZ3uyus" },
  { title: "もう恋なんてしない - 2012 Remaster", url: "https://audio.jukehost.co.uk/gxkPPmpIqAr3PDMjVjpcMzGl1F7NaH6R" }
];

const TRACKS = TRACK_DATA.map((t, i) => ({
  id: `track-${i}`,
  title: t.title,
  artist: "WebOS Curated",
  album: "Universal Collections",
  img: `https://images.unsplash.com/photo-${1600000000000 + (i * 1234567) % 5000000000}?w=400&h=400&fit=crop&q=80`,
  url: t.url
}));

const Card = ({ title, sub, img, theme, onClick, isActive, isPlaying }: any) => (
  <div className="group space-y-3 cursor-pointer" onClick={onClick}>
    <div className={`
      relative aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl border transition-all 
      group-hover:scale-[1.03] group-active:scale-[0.97]
      shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.2)]
      ${isActive ? 'ring-4 ring-blue-500 ring-offset-4 ring-offset-transparent' : 'border-black/5 bg-black/5'}
    `}>
       <img src={img} className="w-full h-full object-cover" alt="" />
       <div className={`absolute inset-0 bg-black/30 transition-opacity flex items-center justify-center ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
          <div className="p-5 rounded-full bg-white/30 backdrop-blur-md text-white shadow-2xl scale-100 transition-transform shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)]">
            {(isActive && isPlaying) ? (
              <div className="flex gap-1 items-end h-7">
                <div className="w-1 bg-white animate-[music-bar_0.6s_ease-in-out_infinite]" style={{height: '60%'}} />
                <div className="w-1 bg-white animate-[music-bar_0.8s_ease-in-out_infinite]" style={{height: '100%'}} />
                <div className="w-1 bg-white animate-[music-bar_0.5s_ease-in-out_infinite]" style={{height: '80%'}} />
              </div>
            ) : <Play size={28} fill="currentColor"/>}
          </div>
       </div>
    </div>
    <div className="px-1 text-center sm:text-left">
       <h4 className={`text-[14px] font-black truncate leading-tight ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{title}</h4>
       <p className="text-[10px] font-bold opacity-30 uppercase tracking-[0.2em] mt-0.5">{sub}</p>
    </div>
  </div>
);

const Section = ({ title, items, theme, onTrackSelect, activeTrackId, isPlaying }: any) => (
  <section className="space-y-8">
    <div className="flex items-center justify-between px-2">
       <h2 className="text-3xl font-black tracking-tighter">{title}</h2>
       <button className="text-[11px] font-black uppercase tracking-widest text-blue-500 hover:text-blue-600 transition-colors">See All</button>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
       {items.map((i: any) => (
         <Card 
            key={i.id} 
            {...i} 
            theme={theme} 
            onClick={() => onTrackSelect(i)} 
            isActive={activeTrackId === i.id}
            isPlaying={isPlaying}
          />
        ))}
    </div>
  </section>
);

const MediaWrapper = ({ title, icon: Icon, children, theme, sidebarItems }: any) => (
  <div className={`h-full flex overflow-hidden ${theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-white text-black'}`}>
     <aside className={`w-72 border-r flex flex-col p-6 space-y-10 shrink-0 ${theme === 'dark' ? 'bg-black/40 border-white/5' : 'bg-[#f8f8f8] border-black/5'}`}>
        <div className="px-2 flex items-center gap-4">
           <div className="p-2.5 rounded-2xl bg-blue-600 text-white shadow-[0_10px_20px_rgba(59,130,246,0.3),inset_0_1px_1px_rgba(255,255,255,0.3)]"><Icon size={24}/></div>
           <h1 className="text-2xl font-black tracking-tighter">{title}</h1>
        </div>
        <div className="space-y-1.5">
           {sidebarItems.map((item: any) => (
             <button key={item.label} className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-[13px] font-bold transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] ${item.active ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20' : 'opacity-60 hover:opacity-100 hover:bg-black/5'}`}>
                <item.icon size={18} />
                {item.label}
             </button>
           ))}
        </div>
     </aside>
     <main className="flex-1 overflow-y-auto custom-scrollbar p-12 space-y-20 animate-fade-in pb-48" key={title}>
        <div className="flex items-center justify-between mb-4">
           <div className={`flex items-center gap-3 px-6 py-3 rounded-[2rem] border w-[400px] shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)] ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/5'}`}>
              <Search size={18} className="opacity-40"/>
              <input type="text" placeholder={`Search your library`} className="bg-transparent outline-none text-sm font-semibold w-full placeholder:opacity-30"/>
           </div>
           <div className="flex gap-5 opacity-40">
              <button className="hover:opacity-100 transition-opacity"><Share size={20}/></button>
              <button className="hover:opacity-100 transition-opacity"><MoreHorizontal size={20}/></button>
           </div>
        </div>
        {children}
     </main>
  </div>
);

const Music = ({ theme }: any) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  // Sync volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Handle Play/Pause logic carefully
  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.error("Playback error:", e));
    }
  };

  const handleNext = () => {
    const nextIdx = (currentTrackIndex + 1) % TRACKS.length;
    setCurrentTrackIndex(nextIdx);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    const prevIdx = currentTrackIndex === 0 ? TRACKS.length - 1 : currentTrackIndex - 1;
    setCurrentTrackIndex(prevIdx);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current) {
      const newTime = (parseFloat(e.target.value) / 100) * audioRef.current.duration;
      audioRef.current.currentTime = newTime;
      setProgress(parseFloat(e.target.value));
    }
  };

  const onTrackSelect = (track: any) => {
    const idx = TRACKS.findIndex(t => t.id === track.id);
    if (idx === currentTrackIndex) {
      togglePlay();
    } else {
      setCurrentTrackIndex(idx);
      setIsPlaying(true);
    }
  };

  // Explicitly handle source changes and autoplay
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load(); // Force reset buffer for new track
      if (isPlaying) {
        audioRef.current.play().catch(e => {
          console.warn("Autoplay blocked or stream failed:", e);
          setIsPlaying(false);
        });
      }
    }
  }, [currentTrackIndex]);

  // Keep state in sync with actual audio element events
  const onAudioPlay = () => setIsPlaying(true);
  const onAudioPause = () => setIsPlaying(false);

  return (
    <div className="h-full relative overflow-hidden">
      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
        onPlay={onAudioPlay}
        onPause={onAudioPause}
        crossOrigin="anonymous"
        preload="auto"
      />

      <MediaWrapper 
        title="Music" 
        icon={MusicIcon} 
        theme={theme} 
        sidebarItems={[
          {label: 'Listen Now', icon: Play, active: true}, 
          {label: 'Browse', icon: Search}, 
          {label: 'Radio', icon: Radio}, 
          {label: 'Library', icon: MusicIcon}
        ]}
      >
        <Section 
          title="Curated Favorites" 
          theme={theme} 
          items={TRACKS.slice(0, 5)} 
          onTrackSelect={onTrackSelect}
          activeTrackId={currentTrack.id}
          isPlaying={isPlaying}
        />
        <Section 
          title="Made For You" 
          theme={theme} 
          items={TRACKS.slice(5, 15)} 
          onTrackSelect={onTrackSelect}
          activeTrackId={currentTrack.id}
          isPlaying={isPlaying}
        />
        <Section 
          title="WebOS Archive" 
          theme={theme} 
          items={TRACKS.slice(15, 33)} 
          onTrackSelect={onTrackSelect}
          activeTrackId={currentTrack.id}
          isPlaying={isPlaying}
        />
      </MediaWrapper>

      {/* Global Player Bar - Refined with Highlights and Shadows */}
      <div className={`
        fixed bottom-0 left-0 right-0 h-28 border-t backdrop-blur-[80px] flex items-center justify-between px-12 z-50 transition-all
        shadow-[0_-20px_50px_-10px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.1)]
        ${theme === 'dark' ? 'bg-black/50 border-white/5 text-white' : 'bg-white/70 border-black/5 text-black'}
      `}>
        {/* Track Info */}
        <div className="flex items-center gap-5 w-1/3 min-w-0">
           <div className="w-16 h-16 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.2)] overflow-hidden shrink-0 border border-white/10 group cursor-pointer">
              <img src={currentTrack.img} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="" />
           </div>
           <div className="min-w-0">
              <h4 className="font-black text-[15px] truncate tracking-tight mb-0.5">{currentTrack.title}</h4>
              <p className="text-[10px] opacity-40 uppercase tracking-[0.25em] font-black truncate">{currentTrack.artist}</p>
           </div>
           <button className="opacity-30 hover:opacity-100 hover:text-red-500 transition-all ml-3"><Heart size={20} /></button>
        </div>

        {/* Center Controls */}
        <div className="flex flex-col items-center gap-3 flex-1 max-w-2xl px-6">
           <div className="flex items-center gap-10">
              <button onClick={() => {}} className="opacity-20 hover:opacity-100 transition-opacity"><Shuffle size={18}/></button>
              <button onClick={handlePrev} className="opacity-60 hover:opacity-100 active:scale-90 transition-all"><SkipBack size={28} fill="currentColor" /></button>
              <button 
                onClick={togglePlay} 
                className="w-14 h-14 rounded-full bg-white text-black shadow-[0_10px_25px_rgba(255,255,255,0.2),inset_0_1px_2px_rgba(255,255,255,0.4)] hover:scale-110 active:scale-95 transition-all flex items-center justify-center"
              >
                {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} className="ml-1" fill="currentColor" />}
              </button>
              <button onClick={handleNext} className="opacity-60 hover:opacity-100 active:scale-90 transition-all"><SkipForward size={28} fill="currentColor" /></button>
              <button onClick={() => {}} className="opacity-20 hover:opacity-100 transition-opacity"><Repeat size={18}/></button>
           </div>
           
           <div className="w-full flex items-center gap-4">
              <span className="text-[10px] font-black opacity-30 w-10 text-right font-mono">
                {audioRef.current ? Math.floor(audioRef.current.currentTime / 60) + ":" + ("0" + Math.floor(audioRef.current.currentTime % 60)).slice(-2) : "0:00"}
              </span>
              <div className="flex-1 relative flex items-center h-4">
                <input 
                  type="range" 
                  min="0" max="100" 
                  value={progress}
                  onChange={handleProgressChange}
                  className="tahoe-slider-global" 
                />
              </div>
              <span className="text-[10px] font-black opacity-30 w-10 font-mono">
                {audioRef.current && !isNaN(audioRef.current.duration) ? Math.floor(audioRef.current.duration / 60) + ":" + ("0" + Math.floor(audioRef.current.duration % 60)).slice(-2) : "0:00"}
              </span>
           </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center justify-end gap-8 w-1/3 min-w-0">
           <div className="flex items-center gap-4 w-40">
              <button onClick={() => setVolume(v => v === 0 ? 0.8 : 0)} className="opacity-40 hover:opacity-100 shrink-0 transition-opacity">
                {volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>
              <input 
                type="range" 
                min="0" max="1" step="0.01" 
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="tahoe-slider-global h-7" 
              />
           </div>
           <div className="flex items-center gap-5 opacity-40">
              <button className="hover:opacity-100 transition-opacity"><ListIcon size={20}/></button>
              <button className="hover:opacity-100 transition-opacity"><Maximize2 size={18}/></button>
           </div>
        </div>
      </div>

      <style>{`
        @keyframes music-bar {
          0%, 100% { height: 35%; opacity: 0.6; }
          50% { height: 100%; opacity: 1; }
        }
      `}</style>
    </div>
  );
};

const TV = ({ theme }: any) => (
  <MediaWrapper title="TV" icon={Tv} theme={theme} sidebarItems={[{label: 'Watch Now', icon: Play, active: true}, {label: 'Originals', icon: Tv}, {label: 'Store', icon: Search}, {label: 'Library', icon: MusicIcon}]}>
     <Section title="Continue Watching" theme={theme} items={[{title: 'Foundation', sub: 'S2 • E6', img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400'}, {title: 'Severance', sub: 'S1 • E9', img: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400'}]} />
     <Section title="New Original Series" theme={theme} items={[{title: 'The Crowded Room', sub: 'Drama', img: 'https://images.unsplash.com/photo-1598897349489-3d9061277c51?w=400'}, {title: 'Silo', sub: 'Sci-Fi', img: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400'}]} />
  </MediaWrapper>
);

const Podcasts = ({ theme }: any) => (
  <MediaWrapper title="Podcasts" icon={Mic} theme={theme} sidebarItems={[{label: 'Listen Now', icon: Play, active: true}, {label: 'Browse', icon: Search}, {label: 'Top Charts', icon: Radio}, {label: 'Library', icon: MusicIcon}]}>
     <Section title="New & Noteworthy" theme={theme} items={[{title: 'The Daily', sub: 'NYT', img: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400'}, {title: 'Techmeme', sub: 'Daily', img: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400'}]} />
  </MediaWrapper>
);

const QuickTime = ({ theme }: any) => (
  <div className={`h-full flex flex-col items-center justify-center p-10 animate-fade-in ${theme === 'dark' ? 'bg-black text-white' : 'bg-gray-100 text-black'}`}>
     <div className="w-full max-w-5xl aspect-video rounded-[3.5rem] bg-zinc-900 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.7)] flex flex-col items-center justify-center relative overflow-hidden group border border-white/5">
        <video src="https://www.w3schools.com/html/mov_bbb.mp4" className="w-full h-full object-contain" />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
           <button className="p-10 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white shadow-2xl transition-transform hover:scale-110 active:scale-95"><Play size={48} fill="currentColor" /></button>
        </div>
        <div className="absolute bottom-8 left-8 right-8 h-16 glass-dark rounded-[2rem] flex items-center px-8 gap-8 translate-y-24 group-hover:translate-y-0 transition-transform duration-500 shadow-2xl border border-white/10">
           <button className="text-white hover:text-blue-500 transition-all active:scale-90"><Play size={24} fill="currentColor" /></button>
           <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden shadow-inner"><div className="h-full bg-blue-500 w-1/4 shadow-[0_0_10px_#3b82f6]" /></div>
           <span className="text-[11px] font-black opacity-40 uppercase tracking-[0.2em] font-mono">0:45 / 3:12</span>
           <button className="text-white hover:text-blue-500 transition-all active:scale-90"><Maximize2 size={22}/></button>
        </div>
     </div>
     <div className="mt-12 text-center space-y-3">
        <h2 className="text-4xl font-black tracking-tighter">Big Buck Bunny.mp4</h2>
        <p className="text-[12px] font-bold opacity-30 uppercase tracking-[0.5em]">2160p • HEVC Main 10 • 60 FPS</p>
     </div>
  </div>
);

export default { Music, TV, Podcasts, QuickTime };
