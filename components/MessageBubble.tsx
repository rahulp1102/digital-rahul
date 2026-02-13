import React from 'react';
import { ChatMessage } from '../types';
import ReactMarkdown from 'react-markdown';
import { BrainCircuit } from 'lucide-react';

interface Props {
  message: ChatMessage;
}

const MessageBubble: React.FC<Props> = ({ message }) => {
  const isUser = message.role === 'user';

  // FIX: Robust parser that handles streaming (incomplete tags)
  const parseContent = (content: string) => {
    // If no thought tag, return as is
    if (!content.includes('<think>')) {
        return { thought: null, finalAnswer: content };
    }

    // Capture everything inside <think>... (even if </think> hasn't arrived yet)
    const thoughtMatch = content.match(/<think>([\s\S]*?)(?:<\/think>|$)/);
    const thought = thoughtMatch ? thoughtMatch[1].trim() : null;

    // Remove the thought block to get the final answer
    // If we are still streaming the thought, finalAnswer might be empty temporarily
    const finalAnswer = content.replace(/<think>[\s\S]*?(?:<\/think>|$)/, '').trim();

    return { thought, finalAnswer };
  };

  const { thought, finalAnswer } = parseContent(message.content);

  // Don't render empty bubbles if we are just starting to think
  if (!isUser && !thought && !finalAnswer) return null;

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
      <div className={`
        relative max-w-[85%] md:max-w-[75%] 
        ${isUser ? 'bg-[#1F1F1F] text-white border border-white/10 rounded-[22px] rounded-br-sm px-6 py-4 shadow-lg' : 'pl-2 pr-4'}
      `}>
        {isUser ? (
            <p className="text-[15px] font-light leading-relaxed opacity-95 whitespace-pre-wrap">{message.content}</p>
        ) : (
        <div className="group flex gap-4">
             {/* THE AVATAR (Replaces the side line) */}
             <div className="shrink-0 flex flex-col items-center">
                <img 
                  src="/rahul.jpg" 
                  alt="AI" 
                  className="w-8 h-8 rounded-full object-cover border border-white/10 shadow-sm mt-1"
                />
                {/* Optional: Faint line extending down from avatar for long messages */}
                <div className="w-[1px] h-full bg-gradient-to-b from-white/10 to-transparent mt-2 opacity-50" />
             </div>

             <div className="w-full space-y-4">
                
                {/* 1. NEURAL PROCESSING (Collapsible) */}
                {/* We render this if there is a thought, even if incomplete */}
                {thought && (
                    <details className="group/thought" open={finalAnswer === ''}> 
                        {/* Auto-open while thinking (finalAnswer is empty), close when done */}
                        <summary className="cursor-pointer list-none flex items-center gap-2 text-[11px] font-mono text-emerald-500/60 hover:text-emerald-400 transition-colors uppercase tracking-widest mb-3 select-none">
                            <BrainCircuit className="w-3 h-3 animate-pulse" />
                            <span>Neural Processing</span>
                            <span className="opacity-0 group-hover/thought:opacity-100 transition-opacity ml-1 text-[9px] lowercase text-emerald-500/40">
                                (Click to expand)
                            </span>
                        </summary>
                        <div className="pl-4 border-l border-emerald-500/10 mb-4 animate-fade-in">
                            <p className="text-[13px] font-mono text-emerald-500/40 italic leading-relaxed">
                                {thought}
                            </p>
                        </div>
                    </details>
                )}

                {/* 2. THE FINAL ANSWER */}
                {finalAnswer && (
                    <div className="prose prose-invert max-w-none">
                        <div className="text-gray-300 text-[15px] leading-7 font-light tracking-wide
                            prose-p:mb-4 last:prose-p:mb-0
                            prose-headings:text-white prose-headings:font-normal prose-headings:tracking-tight
                            prose-strong:text-white prose-strong:font-medium
                            prose-code:text-blue-200 prose-code:bg-blue-900/20 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-mono prose-code:text-[13px]
                            prose-pre:bg-[#121212] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl
                            prose-ul:list-disc prose-ul:pl-4 prose-li:text-gray-300 prose-li:my-1
                        ">
                            <ReactMarkdown>{finalAnswer}</ReactMarkdown>
                        </div>
                    </div>
                )}
            </div>
        </div>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;