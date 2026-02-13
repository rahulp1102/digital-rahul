import React from 'react';

const TypingIndicator: React.FC = () => {
  return (
    <div className="flex items-center gap-6 pl-0 animate-fade-in opacity-50">
       <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center">
            <span className="text-[9px] font-bold text-white/40 tracking-tighter">DR</span>
       </div>
       <div className="flex items-center space-x-1.5 h-8 px-4 rounded-full">
            <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
    </div>
  );
};

export default TypingIndicator;