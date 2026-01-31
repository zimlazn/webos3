
import React, { useState, useRef, useEffect } from 'react';
import { Camera, Grid, Maximize, X, RefreshCw, Layers } from 'lucide-react';

const PhotoBoothApp: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [photos, setPhotos] = useState<string[]>([]);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => { if (videoRef.current) videoRef.current.srcObject = stream; })
      .catch(err => console.error(err));
    return () => {
      if (videoRef.current?.srcObject) (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
    };
  }, []);

  const takePhoto = () => {
    setFlash(true);
    setTimeout(() => setFlash(false), 150);
    const canvas = document.createElement('canvas');
    if (videoRef.current) {
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(videoRef.current, 0, 0);
      setPhotos([canvas.toDataURL('image/png'), ...photos]);
    }
  };

  return (
    <div className={`h-full flex flex-col p-8 items-center justify-center gap-10 ${theme === 'dark' ? 'bg-[#0a0a0a] text-white' : 'bg-gray-100 text-black'}`}>
      {flash && <div className="fixed inset-0 bg-white z-[100] pointer-events-none" />}
      
      <div className="w-full max-w-4xl flex flex-col items-center gap-10">
         <div className="w-full aspect-video rounded-[3rem] bg-black shadow-2xl overflow-hidden relative border-4 border-white/5">
            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover transform scale-x-[-1]" />
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
               <button onClick={takePhoto} className="w-20 h-20 rounded-full border-4 border-white bg-red-500 shadow-2xl shadow-red-500/40 active:scale-90 transition-all flex items-center justify-center text-white">
                  <div className="w-16 h-16 rounded-full border-2 border-white/20" />
               </button>
            </div>
         </div>

         <div className="w-full flex flex-col gap-4">
            <div className="flex items-center justify-between px-4">
               <h3 className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">Your Gallery</h3>
               <div className="flex gap-4 opacity-40"><Grid size={16}/><Layers size={16}/><RefreshCw size={16}/></div>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 px-2 no-scrollbar">
               {photos.map((p, idx) => (
                 <div key={idx} className="w-40 aspect-video rounded-2xl bg-black shadow-lg overflow-hidden shrink-0 border border-white/5 relative group">
                    <img src={p} className="w-full h-full object-cover transform scale-x-[-1]" alt="" />
                    <button onClick={() => setPhotos(photos.filter((_, i) => i !== idx))} className="absolute top-2 right-2 p-1.5 rounded-full glass-dark opacity-0 group-hover:opacity-100 transition-all"><X size={12}/></button>
                 </div>
               ))}
               {photos.length === 0 && (
                 <div className="w-full h-24 flex items-center justify-center opacity-10 border-2 border-dashed border-current rounded-[2rem]">
                    <span className="text-[10px] font-black uppercase tracking-widest">No Photos Taken</span>
                 </div>
               )}
            </div>
         </div>
      </div>
    </div>
  );
};

export default PhotoBoothApp;
