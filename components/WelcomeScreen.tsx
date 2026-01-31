
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { UserProfile, SystemSettings, Theme } from '../types';
import { WebOSLogo, WALLPAPERS } from '../constants';
import { 
  Globe, Languages, Accessibility, ShieldCheck, UserCircle, 
  FileText, Cloud, BrainCircuit, Palette, ChevronRight, ChevronLeft, Check,
  Github, Moon, Sun, Laptop, Terminal as TerminalIcon, Eye, Lock, Zap
} from 'lucide-react';

interface WelcomeScreenProps {
  onComplete: (user: UserProfile, settingsUpdate: Partial<SystemSettings>) => void;
}

const StepWrapper = ({ children, title, sub, icon: Icon, onNext, onBack, nextLabel = "Continue", canNext = true, showBack = true, isLast = false }: any) => (
  <div className="flex flex-col items-center justify-center h-full w-full max-w-4xl animate-fade-in relative z-10 px-6">
    <div className="w-full flex flex-col md:flex-row gap-8 md:gap-16 items-center">
      <div className="hidden md:flex flex-col items-center justify-center w-1/3 text-center">
        <div className="w-32 h-32 rounded-[2.5rem] bg-white/20 backdrop-blur-3xl flex items-center justify-center shadow-2xl border border-white/20 mb-8 animate-pulse">
          {Icon ? <Icon size={64} className="text-white" /> : <WebOSLogo size={64} className="text-white" />}
        </div>
        <h2 className="text-3xl font-black text-white tracking-tighter mb-2">{title}</h2>
        <p className="text-white/60 text-sm font-medium leading-relaxed">{sub}</p>
      </div>
      <div className="flex-1 w-full bg-white/10 backdrop-blur-[100px] border border-white/20 rounded-[3rem] p-8 md:p-12 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden relative">
        <div className="md:hidden flex flex-col items-center mb-8 text-center">
           <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-4 border border-white/10">
              {Icon ? <Icon size={32} className="text-white" /> : <WebOSLogo size={32} className="text-white" />}
           </div>
           <h2 className="text-2xl font-black text-white">{title}</h2>
        </div>
        <div className="min-h-[280px] flex flex-col justify-center">{children}</div>
        <div className="mt-10 flex justify-between items-center">
          {showBack ? (
            <button onClick={onBack} className="text-white/60 hover:text-white flex items-center gap-2 text-sm font-black uppercase tracking-widest transition-all">
              <ChevronLeft size={20} /> Back
            </button>
          ) : <div />}
          <button 
            disabled={!canNext}
            onClick={onNext} 
            className={`px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-2xl active:scale-95 flex items-center gap-3
              ${canNext ? 'bg-white text-blue-600 hover:bg-gray-100 shadow-white/10' : 'bg-white/10 text-white/20 cursor-not-allowed'}`}
          >
            {isLast ? "Prepare Desktop" : nextLabel} {!isLast && <ChevronRight size={18} />}
          </button>
        </div>
      </div>
    </div>
  </div>
);

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onComplete }) => {
  const [step, setStep] = useState<number>(0);
  const [showTerminal, setShowTerminal] = useState(false);
  const [terminalInput, setTerminalInput] = useState('');
  const terminalRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    region: 'United States',
    language: 'English',
    fullName: '',
    username: '',
    password: '',
    passwordHint: '',
    email: '',
    driveSync: true,
    geminiEnabled: true,
    appearance: 'light' as Theme,
    analyticsEnabled: false,
    privacyAccepted: true,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toUpperCase() === 'L') {
        e.preventDefault();
        setShowTerminal(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (terminalInput === 'cookie\\bypasswos') {
      const bypassImage = 'https://media.tenor.com/AbVld2s5H40AAAAe/steve-jobs-jumpscare.png';
      onComplete({
        username: 'bojaggin',
        fullName: 'boj evets',
        email: 'boj@webos.system',
        role: 'damn bypasser',
        password: '',
        isLoggedIn: true,
        isLocked: true,
        avatarUrl: bypassImage
      }, { theme: 'dark', wallpaper: bypassImage });
    }
    setTerminalInput('');
    setShowTerminal(false);
  };

  const nextStep = useCallback(() => setStep(prev => prev + 1), []);
  const prevStep = useCallback(() => setStep(prev => Math.max(0, prev - 1)), []);

  const handleFinish = () => {
    const newUser: UserProfile = {
      username: formData.username || 'User',
      fullName: formData.fullName,
      email: formData.email || '',
      role: 'Administrator',
      password: formData.password,
      passwordHint: formData.passwordHint,
      avatarUrl: 'https://i.imgur.com/JGK5k1P.png',
      isLoggedIn: !!formData.email,
      isLocked: true
    };
    let selectedWallpaper = WALLPAPERS[0];
    const lightWallpaper = 'https://www.iclarified.com/images/news/97556/465566/465566-960.avif';
    const darkWallpaper = 'https://www.iclarified.com/images/news/97556/465563/465563-960.avif';
    if (formData.appearance === 'light') selectedWallpaper = lightWallpaper;
    else if (formData.appearance === 'dark') selectedWallpaper = darkWallpaper;
    else {
      const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      selectedWallpaper = isSystemDark ? darkWallpaper : lightWallpaper;
    }
    onComplete(newUser, { 
      theme: formData.appearance, 
      wallpaper: selectedWallpaper, 
      geminiEnabled: formData.geminiEnabled,
      nightLight: false,
      brightness: 100
    });
  };

  const regions = [
    'United States', 'Indonesia', 'United Kingdom', 'Japan', 'Germany', 
    'Australia', 'Brazil', 'Canada', 'France', 'Italy', 'Spain', 
    'China', 'South Korea', 'Singapore', 'India', 'Mexico', 'Netherlands',
    'Sweden', 'Switzerland', 'Norway', 'Finland', 'Denmark'
  ].sort();

  return (
    <div className="h-full w-full flex items-center justify-center overflow-hidden relative font-['Inter'] bg-cover bg-center transition-all duration-1000" style={{ backgroundImage: `url(${WALLPAPERS[0]})` }}>
      <div className="absolute inset-0 bg-blue-900/10 backdrop-blur-[120px]" />
      
      {showTerminal && (
        <div className="fixed inset-0 z-[5000] flex items-center justify-center bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-xl p-6 bg-black border border-green-500/30 rounded-2xl shadow-[0_0_50px_rgba(34,197,94,0.2)] font-mono text-green-500">
            <div className="flex items-center gap-2 mb-4 border-b border-green-500/20 pb-2">
              <TerminalIcon size={14} />
              <span className="text-[10px] font-bold uppercase tracking-widest">WebOS Recovery Terminal (3.0)</span>
            </div>
            <form onSubmit={handleTerminalSubmit}>
              <div className="flex items-center gap-2">
                <span className="text-green-500 font-bold">$</span>
                <input ref={terminalRef} type="text" className="bg-transparent border-none outline-none flex-1 text-green-400 font-mono text-sm" value={terminalInput} onChange={e => setTerminalInput(e.target.value)} autoFocus />
              </div>
            </form>
          </div>
        </div>
      )}

      {step === 0 && (
        <div className="flex flex-col items-center justify-center animate-fade-in z-10 text-center">
           <div className="w-32 h-32 bg-white/10 backdrop-blur-3xl rounded-[2.8rem] flex items-center justify-center mb-10 border border-white/30 shadow-2xl hover:scale-110 transition-transform cursor-pointer" onClick={nextStep}>
             <WebOSLogo size={70} theme="dark" />
           </div>
           <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-4">Hello</h1>
           <p className="text-white/50 font-black uppercase tracking-[0.4em] text-xs">Press Continue to setup your workspace</p>
           <button onClick={nextStep} className="mt-16 bg-white text-blue-600 px-12 py-5 rounded-[2rem] font-black uppercase tracking-widest text-sm hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-blue-500/20">Continue</button>
        </div>
      )}

      {step === 1 && (
        <StepWrapper title="Region" sub="Select your country or region." icon={Globe} onNext={nextStep} showBack={false}>
          <div className="grid grid-cols-1 gap-2 overflow-y-auto max-h-[280px] custom-scrollbar pr-2">
            {regions.map(r => (
              <button key={r} onClick={() => setFormData({...formData, region: r})} className={`w-full p-4 rounded-xl flex items-center justify-between font-bold text-sm transition-all ${formData.region === r ? 'bg-white/20 text-white border border-white/20' : 'text-white/40 hover:bg-white/5'}`}>
                {r} {formData.region === r && <Check size={16} />}
              </button>
            ))}
          </div>
        </StepWrapper>
      )}

      {step === 2 && (
        <StepWrapper title="Language" sub="Choose your primary system language." icon={Languages} onNext={nextStep} onBack={prevStep}>
          <div className="grid grid-cols-1 gap-2 overflow-y-auto max-h-[280px] custom-scrollbar pr-2">
            {['English', 'Indonesian', 'Japanese', 'German', 'French', 'Spanish', 'Chinese', 'Korean'].map(l => (
              <button key={l} onClick={() => setFormData({...formData, language: l})} className={`w-full p-4 rounded-xl flex items-center justify-between font-bold text-sm transition-all ${formData.language === l ? 'bg-white/20 text-white border border-white/20' : 'text-white/40 hover:bg-white/5'}`}>
                {l} {formData.language === l && <Check size={16} />}
              </button>
            ))}
          </div>
        </StepWrapper>
      )}

      {step === 3 && (
        <StepWrapper title="Accessibility" sub="Features that help you use WebOS 3." icon={Accessibility} onNext={nextStep} onBack={prevStep}>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-3">
                <Eye size={20} className="text-white/60" />
                <span className="text-sm font-bold text-white">VoiceOver</span>
              </div>
              <div className="w-10 h-5 rounded-full bg-white/10 relative"><div className="absolute left-0.5 top-0.5 w-4 h-4 rounded-full bg-white/20" /></div>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-3">
                <Zap size={20} className="text-white/60" />
                <span className="text-sm font-bold text-white">Reduce Motion</span>
              </div>
              <div className="w-10 h-5 rounded-full bg-white/10 relative"><div className="absolute left-0.5 top-0.5 w-4 h-4 rounded-full bg-white/20" /></div>
            </div>
          </div>
        </StepWrapper>
      )}

      {step === 4 && (
        <StepWrapper title="Data & Privacy" sub="Your data belongs to you." icon={ShieldCheck} onNext={nextStep} onBack={prevStep}>
          <div className="space-y-6 text-center py-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-600 mx-auto flex items-center justify-center shadow-xl">
              <UserCircle size={32} className="text-white" />
            </div>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm mx-auto">
              WebOS 3 Release is built from the ground up to protect your privacy. We don't track your activity across web apps.
            </p>
            <div className="flex items-center gap-3 justify-center">
              <button className="text-[10px] font-black uppercase tracking-widest text-blue-400 hover:text-blue-300 underline">Learn More</button>
            </div>
          </div>
        </StepWrapper>
      )}

      {step === 5 && (
        <StepWrapper title="Account" sub="Create your local user." icon={UserCircle} onNext={nextStep} onBack={prevStep} canNext={!!(formData.fullName && formData.username && formData.password)}>
           <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-white/40 ml-1">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white outline-none focus:bg-white/20 transition-all text-sm" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-white/40 ml-1">Username</label>
                  <input type="text" placeholder="johndoe" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white outline-none focus:bg-white/20 transition-all text-sm" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-black uppercase text-white/40 ml-1">Password</label>
                <input type="password" placeholder="Required" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white outline-none focus:bg-white/20 transition-all text-sm" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
              </div>
           </div>
        </StepWrapper>
      )}

      {step === 6 && (
        <StepWrapper title="Appearance" sub="Select workspace theme." icon={Palette} onNext={handleFinish} onBack={prevStep} isLast={true}>
           <div className="grid grid-cols-3 gap-4">
              {(['light', 'dark', 'auto'] as Theme[]).map(t => (
                <button key={t} onClick={() => setFormData({...formData, appearance: t})} className={`flex flex-col items-center gap-3 p-2 transition-all rounded-3xl ${formData.appearance === t ? 'bg-white/10' : ''}`}>
                  <div className={`w-full aspect-video rounded-2xl border-4 transition-all flex items-center justify-center ${formData.appearance === t ? 'border-white scale-105 shadow-2xl' : 'border-white/10 opacity-60'}`}>
                    {t === 'light' ? <Sun size={24} /> : t === 'dark' ? <Moon size={24} /> : <Laptop size={24} />}
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-widest ${formData.appearance === t ? 'text-white' : 'text-white/40'}`}>{t}</span>
                </button>
              ))}
           </div>
        </StepWrapper>
      )}
    </div>
  );
};

export default WelcomeScreen;
