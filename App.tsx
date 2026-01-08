
import React, { useState, useEffect, useRef } from 'react';
import { Step, AppMode, UserAnswers, ChatMessage, RoadmapData } from './types';
import { generateRoadmap, askCodingQuestion } from './geminiService';

const QUESTIONS = [
  "Kya aapke paas Laptop ya Computer hai? (Yes / No)",
  "Aap kis cheez mein interested hain? (e.g. Web Development, Python, AI)",
  "Aap rozana kitna waqt de sakte hain? (e.g. 2 hours, 4 hours)",
  "Aapka current coding experience kya hai? (Beginner, Intermediate, ya Pro)"
];

const MagicRobotSlam = ({ onComplete }: { onComplete: () => void }) => {
  const [phase, setPhase] = useState<'FLYING' | 'STOPPED' | 'SLAMMING' | 'BURST' | 'DONE'>('FLYING');

  useEffect(() => {
    const sequence = async () => {
      // Flying duration
      await new Promise(r => setTimeout(r, 2500));
      setPhase('STOPPED');
      
      // Look around/Pause
      await new Promise(r => setTimeout(r, 800));
      setPhase('SLAMMING');
      
      // Impact mid-slam
      await new Promise(r => setTimeout(r, 500));
      setPhase('BURST');
      
      // Settle
      await new Promise(r => setTimeout(r, 1200));
      setPhase('DONE');
      onComplete();
    };
    sequence();
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center h-64 md:h-96">
      {/* Robot Wrapper */}
      <div className={`transition-all duration-300 ${phase === 'FLYING' ? 'animate-fly' : 'animate-hover'}`}>
        <div className="relative flex flex-col items-center depth-shadow">
          
          {/* Realistic Magic Stick */}
          <div 
            className={`absolute right-[-60px] top-[-40px] origin-bottom transition-all duration-300 z-30`}
            style={{ 
                animation: phase === 'SLAMMING' || phase === 'BURST' || phase === 'DONE' ? 'slam-realistic 0.8s forwards' : 'none',
                transform: phase === 'FLYING' || phase === 'STOPPED' ? 'rotate(-25deg)' : 'none'
            }}
          >
            <div className="w-3 h-40 bg-gradient-to-b from-slate-400 via-slate-700 to-slate-900 rounded-full border border-white/10 relative shadow-xl">
              {/* Gem on top */}
              <div className="absolute top-0 -left-2 w-7 h-7 bg-cyan-400 rounded-full blur-[1px] shadow-[0_0_30px_#06b6d4,0_0_60px_#06b6d4] flex items-center justify-center">
                 <div className="w-3 h-3 bg-white rounded-full opacity-80 blur-[1px]"></div>
              </div>
              {/* Gold Accents */}
              <div className="absolute top-10 left-0 w-full h-1 bg-amber-500/50"></div>
              <div className="absolute bottom-10 left-0 w-full h-1 bg-amber-500/50"></div>
            </div>
          </div>

          {/* 3D Styled Robot */}
          <div className="relative flex flex-col items-center scale-75 md:scale-100">
            {/* Robot Head (3D styled with gradients) */}
            <div className="w-40 h-32 bg-gradient-to-br from-slate-800 to-slate-950 border-4 border-cyan-500/80 rounded-[2.5rem] relative flex items-center justify-center overflow-hidden shadow-[inset_0_4px_10px_rgba(255,255,255,0.1),0_10px_30px_rgba(0,0,0,0.5)]">
               <div className="flex gap-8">
                  <div className="relative">
                    <div className="w-5 h-5 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_15px_#06b6d4]"></div>
                    <div className="absolute top-0 left-0 w-full h-full bg-cyan-400 rounded-full blur-sm opacity-50"></div>
                  </div>
                  <div className="relative">
                    <div className="w-5 h-5 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_15px_#06b6d4]"></div>
                    <div className="absolute top-0 left-0 w-full h-full bg-cyan-400 rounded-full blur-sm opacity-50"></div>
                  </div>
               </div>
               {/* Digital Mouth/Viz */}
               <div className="absolute bottom-6 w-16 h-1 bg-cyan-500/40 rounded-full overflow-hidden">
                  <div className="w-full h-full bg-cyan-400 animate-[pulse_0.5s_infinite]"></div>
               </div>
               {/* Glass Reflection */}
               <div className="absolute top-2 left-6 w-10 h-3 bg-white/10 rounded-full rotate-[-10deg]"></div>
            </div>

            {/* Antena */}
            <div className="absolute top-[-30px] left-1/2 -translate-x-1/2 w-1.5 h-10 bg-gradient-to-b from-cyan-400 to-slate-700">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-cyan-400 rounded-full shadow-[0_0_20px_#06b6d4] animate-pulse"></div>
            </div>

            {/* Body */}
            <div className="w-32 h-32 bg-gradient-to-br from-slate-800 to-slate-950 border-4 border-cyan-500/80 rounded-[2rem] mt-[-15px] relative z-10 flex items-center justify-center shadow-2xl">
               <div className="w-16 h-16 border-4 border-dashed border-cyan-500/30 rounded-full animate-[spin_4s_linear_infinite] flex items-center justify-center">
                  <div className="w-8 h-8 bg-cyan-500/10 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_#06b6d4]"></div>
                  </div>
               </div>
               {/* Side Thrusters */}
               <div className="absolute left-[-15px] top-10 w-4 h-12 bg-slate-700 rounded-l-lg border-l-2 border-cyan-500"></div>
               <div className="absolute right-[-15px] top-10 w-4 h-12 bg-slate-700 rounded-r-lg border-r-2 border-cyan-500"></div>
            </div>

            {/* Jet Engine Glow (3D effect) */}
            <div className="relative mt-[-10px]">
               <div className="w-20 h-8 bg-slate-900 rounded-full relative z-20 flex justify-around px-4">
                  <div className="w-3 h-3 bg-cyan-500/50 rounded-full blur-[2px]"></div>
                  <div className="w-3 h-3 bg-cyan-500/50 rounded-full blur-[2px]"></div>
               </div>
               {/* Engine Flame */}
               <div className="absolute top-4 left-1/2 -translate-x-1/2 w-16 h-20 bg-gradient-to-b from-cyan-400 via-cyan-600 to-transparent opacity-60 blur-md animate-engine z-10 rounded-b-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Cinematic Impact Effects */}
      {phase === 'BURST' && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-none z-50">
          {/* Main Shockwave */}
          <div className="shockwave-impact w-4 h-4 animate-[shockwave-fast_0.8s_ease-out_forwards]"></div>
          <div className="shockwave-impact w-4 h-4 animate-[shockwave-fast_0.8s_ease-out_0.1s_forwards] border-cyan-300"></div>
          
          {/* Intense Glow Flash */}
          <div className="absolute top-0 left-0 w-96 h-96 -translate-x-1/2 -translate-y-1/2 bg-cyan-400/20 blur-[100px] animate-[pulse_0.4s_ease-out_forwards]"></div>

          {/* High-def Particles */}
          {[...Array(40)].map((_, i) => {
             const angle = (Math.PI * 2 * i) / 40;
             const dist = 200 + Math.random() * 400;
             const delay = Math.random() * 0.3;
             return (
               <div 
                 key={i} 
                 className="particle-magic"
                 style={{
                   width: Math.random() * 6 + 2 + 'px',
                   height: Math.random() * 6 + 2 + 'px',
                   '--tx': Math.cos(angle) * dist + 'px',
                   '--ty': Math.sin(angle) * dist + 'px',
                   animation: `magic-scatter 1s cubic-bezier(0, .9, .57, 1) ${delay}s forwards`
                 } as any}
               ></div>
             );
          })}
        </div>
      )}
    </div>
  );
};

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.LANDING);
  const [showUI, setShowUI] = useState(false);
  const [currentStep, setCurrentStep] = useState<Step>(Step.LAPTOP);
  const [answers, setAnswers] = useState<UserAnswers>({ hasLaptop: '', interest: '', timeCommitment: '', experienceLevel: '' });
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [roadmap, setRoadmap] = useState<RoadmapData | null>(null);
  
  const chatEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isProcessing, selectedImage]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setSelectedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSend = async () => {
    if ((!inputValue.trim() && !selectedImage) || isProcessing) return;
    const userText = inputValue.trim();
    const userImg = selectedImage;
    setInputValue('');
    setSelectedImage(null);
    setMessages(prev => [...prev, { role: 'user', text: userText, image: userImg || undefined }]);
    if (mode === AppMode.ROADMAP) await processRoadmapStep(userText);
    else await processQnAStep(userText, userImg || undefined);
  };

  const processRoadmapStep = async (userText: string) => {
    const newAnswers = { ...answers };
    let nextStep = currentStep;
    if (currentStep === Step.LAPTOP) { newAnswers.hasLaptop = userText; nextStep = Step.INTEREST; }
    else if (currentStep === Step.INTEREST) { newAnswers.interest = userText; nextStep = Step.TIME; }
    else if (currentStep === Step.TIME) { newAnswers.timeCommitment = userText; nextStep = Step.EXPERIENCE; }
    else if (currentStep === Step.EXPERIENCE) { newAnswers.experienceLevel = userText; nextStep = Step.GENERATING; }
    setAnswers(newAnswers);
    setCurrentStep(nextStep);
    if (nextStep < Step.GENERATING) {
      setTimeout(() => setMessages(prev => [...prev, { role: 'model', text: QUESTIONS[nextStep] }]), 600);
    } else if (nextStep === Step.GENERATING) {
      setIsProcessing(true);
      const result = await generateRoadmap(newAnswers);
      if (result) { setRoadmap(result); setCurrentStep(Step.COMPLETED); }
      setIsProcessing(false);
    }
  };

  const processQnAStep = async (userText: string, image?: string) => {
    setIsProcessing(true);
    const aiResponse = await askCodingQuestion(userText || "Explain this", image);
    setMessages(prev => [...prev, { role: 'model', text: aiResponse }]);
    setIsProcessing(false);
  };

  const startMode = (selectedMode: AppMode) => {
    setMode(selectedMode);
    if (selectedMode === AppMode.ROADMAP) {
      setMessages([{ role: 'model', text: "Welcome! Chalein, aapka learning roadmap banate hain." }, { role: 'model', text: QUESTIONS[0] }]);
    } else {
      setMessages([{ role: 'model', text: "Assalam-o-Alaikum! Main Code Master hoon. Coding ke bare mein kuch bhi pucho!" }]);
    }
  };

  if (mode === AppMode.LANDING) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-[#020617] relative p-6">
        <div className="absolute inset-0 bg-grid opacity-20"></div>
        
        <MagicRobotSlam onComplete={() => setShowUI(true)} />

        {showUI && (
          <div className="mt-8 md:mt-12 text-center animate-in fade-in slide-in-from-bottom-10 duration-1000">
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-4 neon-text-cyan">
              NEOMENTOR <span className="text-cyan-400">AI</span>
            </h1>
            <p className="text-slate-500 font-bold uppercase tracking-[0.4em] md:tracking-[0.6em] mb-8 md:mb-12 text-xs md:text-sm">Beyond Human Mentorship</p>
            
            <button 
              onClick={() => setMode(AppMode.SELECTION)}
              className="relative px-16 md:px-24 py-5 md:py-7 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-[1.5rem] md:rounded-[2rem] font-black text-2xl md:text-3xl shadow-[0_0_60px_rgba(6,182,212,0.7)] transition-all active:scale-95 group flex items-center gap-4 md:gap-6 mx-auto cursor-pointer"
            >
              START
              <svg className="w-8 h-8 md:w-10 md:h-10 group-hover:translate-x-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M13 7l5 5-5 5M6 7l5 5-5 5" />
              </svg>
            </button>
          </div>
        )}
      </div>
    );
  }

  if (mode === AppMode.SELECTION) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center p-6 space-y-8 md:space-y-12 bg-grid animate-in fade-in zoom-in-95 duration-700">
        <div className="text-center space-y-2 md:space-y-4">
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white">NEOMENTOR <span className="neon-text-cyan">AI</span></h1>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-xs md:text-sm">Select Core Function</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 w-full max-w-5xl">
          <button onClick={() => startMode(AppMode.ROADMAP)} className="glass-card p-8 md:p-14 rounded-[2.5rem] md:rounded-[4rem] border-cyan-500/30 hover:border-cyan-500 hover:shadow-[0_0_40px_rgba(6,182,212,0.2)] transition-all text-left group">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-cyan-500/20 rounded-2xl md:rounded-3xl flex items-center justify-center mb-6 md:mb-10 group-hover:scale-110 transition-transform">
              <svg className="w-10 h-10 md:w-12 md:h-12 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 20l-5.447-2.724A2 2 0 013 15.488V5.13a2 2 0 011.13-1.789L9 1m0 19l5.447-2.724A2 2 0 0021 15.488V5.13a2 2 0 00-1.13-1.789L15 1m-6 19v-9m6 9v-9m-6-9l6 6m0-6l-6 6" /></svg>
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-2 md:mb-4">Learn Coding</h2>
            <p className="text-slate-400 text-sm md:text-lg leading-relaxed">Personalized roadmaps created by AI based on your unique goals.</p>
          </button>
          <button onClick={() => startMode(AppMode.QNA)} className="glass-card p-8 md:p-14 rounded-[2.5rem] md:rounded-[4rem] border-purple-500/30 hover:border-purple-500 hover:shadow-[0_0_40px_rgba(168,85,247,0.2)] transition-all text-left group">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-purple-500/20 rounded-2xl md:rounded-3xl flex items-center justify-center mb-6 md:mb-10 group-hover:scale-110 transition-transform">
              <svg className="w-10 h-10 md:w-12 md:h-12 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-2 md:mb-4">Code Master</h2>
            <p className="text-slate-400 text-sm md:text-lg leading-relaxed">Expert level debugging and code explanation with vision capabilities.</p>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full flex flex-col items-center p-4 md:p-10 animate-in fade-in duration-500 overflow-hidden">
      <header className="w-full max-w-4xl mb-4 md:mb-8 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3 md:gap-5 cursor-pointer group" onClick={() => setMode(AppMode.SELECTION)}>
          <div className="bg-slate-900 border border-cyan-500/50 p-2 md:p-4 rounded-xl md:rounded-2xl group-hover:bg-cyan-500/10 transition-all shadow-lg"><svg className="w-5 h-5 md:w-7 md:h-7 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg></div>
          <h1 className="text-xl md:text-3xl font-black text-white tracking-tight italic">{mode === AppMode.ROADMAP ? 'NEURAL PATH' : 'CODE MASTER'}</h1>
        </div>
      </header>
      <main className="w-full max-w-4xl flex-1 min-h-0 flex flex-col glass-card rounded-[2.5rem] md:rounded-[4rem] border-slate-700/50 overflow-hidden relative shadow-[0_40px_100px_rgba(0,0,0,0.6)]">
        {currentStep === Step.COMPLETED && roadmap ? (
          <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar p-6 md:p-10 space-y-6 md:space-y-10 animate-in fade-in">
             <div className="bg-gradient-to-br from-cyan-950/40 to-slate-900 border border-cyan-500/20 rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 text-center shadow-2xl">
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 md:mb-6">Roadmap Ready</h2>
              <p className="text-cyan-400 font-black uppercase text-xs md:text-sm tracking-[0.3em] md:tracking-[0.5em]">{roadmap.studentLevel}</p>
            </div>
            <div className="whitespace-pre-wrap text-slate-200 bg-slate-950/60 p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-slate-800 leading-relaxed font-semibold text-lg md:text-xl shadow-inner">
              {roadmap.roadmap}
            </div>
            <button onClick={() => setMode(AppMode.SELECTION)} className="w-full bg-cyan-500 text-slate-950 py-6 md:py-8 rounded-[1.5rem] md:rounded-[2rem] font-black text-xl md:text-2xl shadow-[0_20px_40px_rgba(6,182,212,0.3)] hover:bg-cyan-400 active:scale-95 transition-all">TERMINATE & REBOOT</button>
          </div>
        ) : (
          <div className="flex-1 min-h-0 flex flex-col">
            <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar p-6 md:p-10 space-y-6 md:space-y-8">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-4`}>
                  <div className={`max-w-[90%] md:max-w-[85%] px-5 md:px-8 py-4 md:py-5 rounded-[1.5rem] md:rounded-[2.5rem] text-sm md:text-lg font-bold ${msg.role === 'user' ? 'bg-cyan-600 text-white shadow-2xl shadow-cyan-900/40 rounded-tr-none' : 'bg-slate-800/80 text-slate-100 border border-slate-700 rounded-tl-none prose prose-invert max-w-none'}`}>
                    {msg.image && <img src={msg.image} className="w-full max-h-[300px] md:max-h-[500px] object-cover rounded-[1.5rem] md:rounded-[2rem] mb-4 md:mb-6 border-4 border-white/5" />}
                    {msg.text && <div className="whitespace-pre-wrap leading-relaxed">{msg.text}</div>}
                  </div>
                </div>
              ))}
              {isProcessing && <div className="flex gap-2 md:gap-3 px-6 md:px-10 py-4"><span className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_10px_#06b6d4]"></span><span className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 bg-cyan-400 rounded-full animate-pulse delay-100 shadow-[0_0_10px_#06b6d4]"></span><span className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 bg-cyan-400 rounded-full animate-pulse delay-200 shadow-[0_0_10px_#06b6d4]"></span></div>}
              <div ref={chatEndRef} />
            </div>
            <div className="p-6 md:p-10 border-t border-slate-800/50 bg-slate-950/60 backdrop-blur-3xl shrink-0">
              {selectedImage && (
                <div className="mb-4 md:mb-8 relative inline-block animate-in zoom-in-50">
                  <img src={selectedImage} className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-[1.5rem] md:rounded-[2.5rem] border-4 border-cyan-500 shadow-[0_0_40px_rgba(6,182,212,0.4)]" />
                  <button onClick={() => setSelectedImage(null)} className="absolute -top-3 md:-top-4 -right-3 md:-right-4 bg-red-500 text-white w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full font-black border-4 border-slate-950 text-lg md:text-xl shadow-lg">×</button>
                </div>
              )}
              <div className="flex gap-3 md:gap-5 items-center">
                <button onClick={() => fileInputRef.current?.click()} className="p-4 md:p-6 bg-slate-800 rounded-xl md:rounded-[2rem] text-slate-400 hover:text-cyan-400 hover:bg-slate-700 transition-all shadow-xl active:scale-90"><svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" strokeWidth={2.5} /></svg></button>
                <input type="file" ref={fileInputRef} hidden accept="image/*" onChange={handleImageUpload} />
                <button onClick={() => {
                   const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
                   if (SpeechRecognition) {
                     const recognition = new SpeechRecognition();
                     recognition.lang = 'ur-PK';
                     recognition.onstart = () => setIsRecording(true);
                     recognition.onend = () => setIsRecording(false);
                     recognition.onresult = (e: any) => setInputValue(prev => prev + " " + e.results[0][0].transcript);
                     recognition.start();
                   }
                }} className={`p-4 md:p-6 rounded-xl md:rounded-[2rem] transition-all shadow-xl active:scale-90 ${isRecording ? 'bg-red-500 text-white animate-pulse shadow-[0_0_30px_rgba(239,68,68,0.5)]' : 'bg-slate-800 text-slate-400 hover:text-cyan-400'}`}><svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m8 0h-3m4-8a3 3 0 01-3 3V5a3 3 0 116 0v6z" strokeWidth={2.5} /></svg></button>
                <input
                  type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type expert..." className="flex-1 px-6 md:px-10 py-4 md:py-6 bg-slate-900/80 border border-slate-700 rounded-xl md:rounded-[2.5rem] text-white outline-none focus:ring-4 focus:ring-cyan-500/20 transition-all font-black text-base md:text-xl placeholder:text-slate-600"
                />
                <button onClick={handleSend} disabled={isProcessing} className="bg-cyan-500 text-slate-950 px-8 md:px-12 py-4 md:py-6 rounded-xl md:rounded-[2.5rem] font-black shadow-[0_20px_40px_rgba(6,182,212,0.3)] hover:bg-cyan-400 active:scale-90 transition-all"><svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={5} d="M14 5l7 7-7 7M5 5l7 7-7 7" /></svg></button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
