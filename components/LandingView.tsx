import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface LandingViewProps {
  onStart: (message?: string) => void;
}

const LandingView: React.FC<LandingViewProps> = ({ onStart }) => {
  const starters = [
    "What are you building lately?",
    "Thoughts on the future of AI?",
    "Tell me about your design philosophy.",
    "Give me some career advice."
  ];

  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center justify-start pt-16 pb-32 px-6 text-center max-w-5xl mx-auto relative perspective-1000 overflow-y-auto">
      
      {/* Hero Section */}
      <div className="flex flex-col items-center mb-16 relative z-10">
        
        {/* Living Avatar Identity */}
        <div className="relative mb-8 group cursor-default animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          {/* Outer Glow */}
          <div className="absolute inset-0 bg-blue-500/20 blur-[60px] rounded-full opacity-20 group-hover:opacity-50 transition-opacity duration-1000"></div>
          
          <div className="relative w-32 h-32 rounded-full p-1 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl shadow-2xl animate-float-slow group-hover:scale-105 transition-transform duration-700">
             
             {/* THE IMAGE */}
             <img 
               src="/rahul.jpg" 
               alt="Rahul" 
               className="w-full h-full rounded-full object-cover border border-white/10 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]"
             />
             
             {/* Neural Pulse Indicator */}
             <div className="absolute bottom-2 right-2 w-4 h-4 bg-emerald-500 border-4 border-[#020204] rounded-full shadow-[0_0_10px_rgba(16,185,129,0.8)] z-20">
               <div className="absolute inset-0 bg-emerald-400 rounded-full animate-ping opacity-75"></div>
             </div>

             {/* Subtle Sheen Overlay */}
             <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-extralight text-white mb-6 tracking-tight leading-tight animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          Talk to <span className="font-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-white to-blue-200 animate-gradient-x pb-2 inline-block">Digital Rahul</span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-text-muted text-lg md:text-xl max-w-lg leading-relaxed font-light opacity-0 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
          Can’t talk to me? Talk to him. <br/>
          <span className="text-sm opacity-60">A persistent digital identity simulating my thoughts.</span>
        </p>
      </div>

      {/* Interactive Starter Cards */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 mb-20 max-w-2xl opacity-0 animate-fade-in-up" style={{ animationDelay: '700ms' }}>
        {starters.map((starter, idx) => (
          <button
            key={idx}
            onClick={() => onStart(starter)}
            style={{ animationDelay: `${800 + (idx * 150)}ms` }}
            className="group relative overflow-hidden px-6 py-5 bg-glass border border-glass-border hover:border-white/10 hover:bg-glass-hover rounded-xl text-text-sub hover:text-white transition-all duration-500 text-sm font-light text-left flex items-center justify-between backdrop-blur-sm hover:shadow-[0_0_30px_-10px_rgba(255,255,255,0.05)] hover:scale-[1.02] active:scale-[0.98]"
          >
            <span className="relative z-10 transition-colors duration-300">{starter}</span>
            <ArrowRight className="w-4 h-4 opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-out text-white/70" />
          </button>
        ))}
      </div>

      {/* CTA Button - Tactile Pill */}
      <div className="animate-fade-in-up opacity-0" style={{ animationDelay: '1200ms' }}>
        <button
          onClick={() => onStart()}
          className="group relative px-10 py-4 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 backdrop-blur-md text-white font-medium text-sm rounded-full transition-all duration-500 shadow-[0_0_0_1px_rgba(255,255,255,0.05)] hover:shadow-[0_0_30px_-5px_rgba(255,255,255,0.1)] flex items-center gap-3 active:scale-95 overflow-hidden"
        >
          {/* Background Ripple Effect (Pseudo) */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

          <Sparkles className="w-4 h-4 text-blue-300/80 group-hover:text-blue-100 transition-colors" />
          <span className="tracking-wide relative z-10">Begin Conversation</span>
        </button>
      </div>
      
      {/* Footer Status */}
      <div className="absolute bottom-8 animate-fade-in opacity-0" style={{ animationDelay: '1500ms' }}>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.02] border border-white/[0.02]">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50"></div>
          <p className="text-[10px] text-text-sub/60 uppercase tracking-widest font-medium">
            System Online
          </p>
        </div>
      </div>
    </div>
  );
};

export default LandingView;
