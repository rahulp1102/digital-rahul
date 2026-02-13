import React, { useState } from 'react';
import LandingView from './components/LandingView';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  const [hasStarted, setHasStarted] = useState(false);
  const [startMessage, setStartMessage] = useState<string | undefined>(undefined);

  const handleStart = (message?: string) => {
    setStartMessage(message);
    setHasStarted(true);
  };

  const handleReset = () => {
    setHasStarted(false);
    setStartMessage(undefined);
  };

  return (
    <main className="w-full h-full relative overflow-hidden bg-[#050505] text-white selection:bg-white/20">
      {/* 1. Base Gradient - Anchors the page in deep charcoal */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-[#0c0c0c] z-0" />
      
      {/* 2. Cinematic Noise Grain - Adds texture */}
      <div className="absolute inset-0 opacity-[0.035] z-[1] pointer-events-none mix-blend-overlay"
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />

      {/* 3. Ambient Lighting - Subtle mood lighting */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none z-0 animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-indigo-900/5 blur-[100px] rounded-full pointer-events-none z-0" />
      
      {/* Content Container */}
      <div className="relative z-10 w-full h-full flex flex-col">
        {!hasStarted ? (
          <LandingView onStart={handleStart} />
        ) : (
          <ChatInterface initialMessage={startMessage} onReset={handleReset} />
        )}
      </div>
    </main>
  );
};

export default App;