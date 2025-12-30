
import React, { useState, useEffect, useRef } from 'react';
import { ScreenState, LoveNote } from './types';
import { NeonButton } from './components/NeonButton';
import { NeonInput } from './components/NeonInput';
import { Fireworks } from './components/Fireworks';
import { FloatingElements } from './components/FloatingElements';
import { generateLoveNote } from './services/geminiService';

const App: React.FC = () => {
  const [screen, setScreen] = useState<ScreenState>(ScreenState.SPLASH);
  const [uid, setUid] = useState('');
  const [pwd, setPwd] = useState('');
  const [date, setDate] = useState('');
  const [nick, setNick] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [countdown, setCountdown] = useState(60);
  const [loveNote, setLoveNote] = useState<LoveNote | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Animation CSS for emojis
  const emojiAnimationStyle = `
    @keyframes floatRotate {
      0% { transform: translateY(0) rotate(0deg) scale(1); }
      50% { transform: translateY(-20px) rotate(10deg) scale(1.1); }
      100% { transform: translateY(0) rotate(0deg) scale(1); }
    }
    .animate-romantic { animation: floatRotate 3s ease-in-out infinite; }
  `;

  // Splash timeout
  useEffect(() => {
    if (screen === ScreenState.SPLASH) {
      const timer = setTimeout(() => setScreen(ScreenState.INTRO), 4000);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  // Countdown logic
  useEffect(() => {
    if (screen === ScreenState.COUNTDOWN) {
      if (countdown > 0) {
        const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
        return () => clearTimeout(timer);
      } else {
        setScreen(ScreenState.CELEBRATION);
      }
    }
  }, [screen, countdown]);

  const handleLogin = () => {
    if (uid.toUpperCase() === "HONEY" && pwd.toUpperCase() === "SONA") {
      setScreen(ScreenState.VERIFY_DATE);
      setErrors({});
    } else {
      setErrors({ login: "Wrong Credentials, Honey" });
    }
  };

  const handleVerifyDate = () => {
    if (date === "01122025") {
      setScreen(ScreenState.VERIFY_NICK);
      setErrors({});
    } else {
      setErrors({ date: "Incorrect Anniversary Date" });
    }
  };

  const handleVerifyNick = async () => {
    if (nick.toUpperCase() === "SHREE") {
      setScreen(ScreenState.COUNTDOWN);
      setErrors({});
      // Start generating the AI love note in the background
      const note = await generateLoveNote(nick);
      setLoveNote(note);
    } else {
      setErrors({ nick: "That's not my favorite nickname!" });
    }
  };

  const startDedication = () => {
    setScreen(ScreenState.DEDICATION);
    // After 4 seconds of dedication, show video
    setTimeout(() => {
      setScreen(ScreenState.VIDEO);
    }, 4000);
  };

  const handlePlayVideo = () => {
    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.play();
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center neon-bg selection:bg-pink-500 selection:text-white">
      <style>{emojiAnimationStyle}</style>
      
      {/* Background Ambience */}
      <FloatingElements />
      
      {/* Splash Screen */}
      {screen === ScreenState.SPLASH && (
        <div className="relative flex flex-col items-center z-10">
          <h1 className="text-7xl font-romantic text-pink-500 neon-text-pink animate-pulse">❤️ HONEY ❤️</h1>
          <p className="mt-8 tracking-[15px] text-white/40 uppercase font-bold text-sm">WELCOME</p>
        </div>
      )}

      {/* Intro Screen */}
      {screen === ScreenState.INTRO && (
        <div className="relative flex flex-col items-center gap-8 z-10">
          <div className="text-9xl animate-romantic">👋</div>
          <h2 className="text-4xl font-romantic neon-text-pink drop-shadow-2xl">Hii….. Honeey</h2>
          <NeonButton onClick={() => setScreen(ScreenState.LOGIN)}>START JOURNEY</NeonButton>
        </div>
      )}

      {/* Login Screen */}
      {screen === ScreenState.LOGIN && (
        <div className="relative flex flex-col items-center gap-6 w-full px-4 z-10">
          <h2 className="text-5xl font-extrabold mb-10 text-white tracking-tighter neon-text-purple uppercase">Secure Login</h2>
          <NeonInput 
            placeholder="USER ID" 
            value={uid} 
            onChange={(e) => setUid(e.target.value)} 
          />
          <NeonInput 
            placeholder="PASSWORD" 
            type="password"
            value={pwd} 
            onChange={(e) => setPwd(e.target.value)} 
            error={errors.login}
          />
          <NeonButton onClick={handleLogin}>UNFOLD SECRETS</NeonButton>
        </div>
      )}

      {/* Anniversary Gate */}
      {screen === ScreenState.VERIFY_DATE && (
        <div className="relative flex flex-col items-center gap-6 w-full px-4 z-10">
          <div className="text-9xl mb-4 animate-romantic">😎</div>
          <h2 className="text-3xl text-center mb-8 neon-text-pink font-black uppercase tracking-tight">OUR SPECIAL DATE</h2>
          <NeonInput 
            placeholder="DDMMYYYY" 
            value={date} 
            onChange={(e) => setDate(e.target.value)} 
            error={errors.date}
          />
          <NeonButton onClick={handleVerifyDate}>VERIFY DATE</NeonButton>
        </div>
      )}

      {/* Nickname Gate */}
      {screen === ScreenState.VERIFY_NICK && (
        <div className="relative flex flex-col items-center gap-6 w-full px-4 z-10">
          <div className="text-9xl mb-4 animate-romantic">🥰</div>
          <h2 className="text-3xl text-center mb-8 neon-text-pink font-black uppercase tracking-tight">FAVORITE NICKNAME?</h2>
          <NeonInput 
            placeholder="ENTER HERE..." 
            value={nick} 
            onChange={(e) => setNick(e.target.value)} 
            error={errors.nick}
          />
          <NeonButton onClick={handleVerifyNick}>CONFIRM LOVE</NeonButton>
        </div>
      )}

      {/* Countdown Screen */}
      {screen === ScreenState.COUNTDOWN && (
        <div className="relative flex flex-col items-center z-10">
          <div className={`text-[12rem] font-black drop-shadow-[0_0_50px_rgba(255,255,255,0.8)] transition-all duration-500 scale-110 ${countdown <= 10 ? 'text-red-500' : 'text-white'}`}>
            {countdown}
          </div>
          <p className="mt-8 text-pink-300 text-xl font-bold animate-pulse tracking-widest uppercase">Preparing the magic...</p>
        </div>
      )}

      {/* Celebration Screen */}
      {screen === ScreenState.CELEBRATION && (
        <div className="relative w-full h-full flex flex-col items-center justify-center z-10">
          <Fireworks />
          <div className="text-center z-10 px-8">
            <h1 className="text-6xl md:text-8xl font-black neon-text-pink leading-none tracking-tighter mb-8 animate-romantic">
              HAPPY NEW YEAR<br />MY LOVE ❤️
            </h1>
            
            {loveNote && (
              <div className="mt-8 max-w-lg mx-auto bg-white/10 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/20 shadow-2xl transition-all duration-1000">
                <p className="text-3xl font-romantic text-pink-200 italic mb-6 leading-relaxed">"{loveNote.message}"</p>
                <div className="h-1 bg-gradient-to-r from-transparent via-pink-400 to-transparent w-full mb-6 opacity-50" />
                <p className="text-lg text-white font-medium whitespace-pre-line leading-relaxed tracking-wide drop-shadow-md">
                  {loveNote.poem}
                </p>
              </div>
            )}

            <div className="mt-12">
              <NeonButton onClick={startDedication}>SEE THE SURPRISE</NeonButton>
            </div>
          </div>
        </div>
      )}

      {/* Dedication Transition */}
      {screen === ScreenState.DEDICATION && (
        <div className="relative flex flex-col items-center z-10 animate-in fade-in zoom-in duration-1000 px-6">
           <h2 className="text-5xl md:text-7xl font-romantic text-white neon-text-pink text-center leading-tight">
             This video is dedicated for u
           </h2>
           <div className="mt-12 flex gap-4">
              <span className="text-4xl animate-romantic delay-100">💖</span>
              <span className="text-4xl animate-romantic delay-300">🎀</span>
              <span className="text-4xl animate-romantic delay-500">💖</span>
           </div>
        </div>
      )}

      {/* Video Screen */}
      {screen === ScreenState.VIDEO && (
        <div className="relative w-full h-full flex items-center justify-center bg-black z-50">
          <video
            ref={videoRef}
            src="lv_0_20251228215859.mp4"
            className="w-full h-full object-contain md:object-cover shadow-[0_0_100px_rgba(255,47,146,0.3)]"
            playsInline
            controls
          />
          <div className="absolute bottom-12 flex flex-col items-center gap-4">
             <NeonButton onClick={handlePlayVideo}>
               <span className="mr-2">▶</span> PLAY IN FULL LOVE
             </NeonButton>
             <p className="text-white/40 text-xs font-bold tracking-widest uppercase">Volume Up, Sweetheart</p>
          </div>
        </div>
      )}

    </div>
  );
};

export default App;
