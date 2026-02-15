import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { rahulService } from '../services/groqService'; 
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import { ArrowUp, ShieldCheck, X } from 'lucide-react';

interface ChatInterfaceProps {
  initialMessage?: string;
  onReset: () => void;
}

const MAX_HISTORY = 8; // 🔥 WORLD-CLASS FIX: Prevents personality drift + token bloat

const ChatInterface: React.FC<ChatInterfaceProps> = ({ initialMessage, onReset }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const hasInitialized = useRef(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (hasInitialized.current) return;

    if (messages.length === 0) {
      hasInitialized.current = true;
      
      if (initialMessage) {
        handleSend(initialMessage);
      } else {
        setMessages([{
          id: 'init-1',
          role: 'model',
          content: "Hey, hope you're doing well. What's up?",
          timestamp: Date.now()
        }]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getTrimmedHistory = (msgs: ChatMessage[]) => {
    // 🧠 Only send last few messages to keep personality stable
    return msgs
      .filter(m => !m.isStreaming && m.content)
      .slice(-MAX_HISTORY)
      .map(m => ({
        role: m.role as "user" | "model",
        content: m.content
      }));
  };

  const simulateHumanDelay = async (text: string) => {
    // ⏳ Dynamic delay based on message length (feels more human)
    const baseDelay = Math.min(400 + text.length * 5, 1200);
    return new Promise((res) => setTimeout(res, baseDelay));
  };

  const handleSend = async (text: string) => {
    if (!text.trim() || isTyping) return;

    const userMsgId = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const userMsg: ChatMessage = { 
      id: userMsgId, 
      role: 'user', 
      content: text, 
      timestamp: Date.now() 
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
    }

    // 🔥 Human realism: slight thinking delay before response starts
    await simulateHumanDelay(text);

    const aiMsgId = `${Date.now() + 1}-${Math.random().toString(36).slice(2, 9)}`;
    const aiMsgPlaceholder: ChatMessage = { 
      id: aiMsgId, 
      role: 'model', 
      content: '', 
      isStreaming: true, 
      timestamp: Date.now() 
    };

    setMessages((prev) => [...prev, aiMsgPlaceholder]);

    let accumulatedText = '';

    try {
      // 🧠 Trimmed history = better realism + faster responses
      const history = getTrimmedHistory(messages);

      const stream = rahulService.sendMessageStream(text, history);

      for await (const chunk of stream) {
        accumulatedText += chunk;

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === aiMsgId
              ? { ...msg, content: accumulatedText }
              : msg
          )
        );
      }
    } catch (error) {
      console.error("Error streaming:", error);

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === aiMsgId
            ? { ...msg, content: "Hmm something glitched. It is what it is.", isStreaming: false }
            : msg
        )
      );
    } finally {
      setIsTyping(false);

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === aiMsgId
            ? { ...msg, isStreaming: false }
            : msg
        )
      );
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(input);
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
  };

  return (
    <div className="flex flex-col min-h-screen w-full relative bg-[#050505]">
      
      {/* Header */}
      <header className="sticky top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent backdrop-blur-[2px]">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={onReset}>
          <div className="relative">
            <img 
              src="/rahul.jpg" 
              alt="DR" 
              className="w-9 h-9 rounded-full object-cover border border-white/10 group-hover:border-white/30 transition-all shadow-lg"
            />
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-black rounded-full animate-pulse"></div>
          </div>

          <div className="flex flex-col">
            <span className="text-sm font-medium text-white/90 group-hover:text-white transition-colors">
              Digital Rahul
            </span>
            <span className="text-[10px] text-emerald-500/80">
              Online
            </span>
          </div>
        </div>

        <button 
          onClick={onReset} 
          className="p-2 text-white/40 hover:text-white transition-colors rounded-full hover:bg-white/5"
        >
          <X className="w-5 h-5" />
        </button>
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto scroll-smooth no-scrollbar pt-20 pb-40">
          <div className="max-w-3xl mx-auto px-4 flex flex-col gap-8">
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}

          {isTyping && messages[messages.length - 1]?.role === 'user' && (
            <div className="w-full flex justify-start pl-2">
              <TypingIndicator />
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Dock */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-t from-[#050505] via-[#050505]/95 to-transparent pt-12 pb-8 px-4">
        <div className="max-w-3xl mx-auto relative">
          <div className="relative flex items-end gap-2 bg-[#141414]/80 backdrop-blur-xl border border-white/10 rounded-[26px] p-2 pr-3 shadow-2xl ring-1 ring-white/5 focus-within:ring-white/10 focus-within:border-white/20 transition-all duration-300">
            <textarea
              ref={inputRef}
              value={input}
              onChange={handleInput}
              onKeyDown={onKeyDown}
              placeholder="Ask me anything..."
              className="w-full bg-transparent text-white placeholder-white/30 text-[15px] px-4 py-3 max-h-[120px] min-h-[24px] resize-none focus:outline-none font-light leading-relaxed"
              rows={1}
              autoFocus
            />
            <div className="pb-1.5">
              <button
                onClick={() => handleSend(input)}
                disabled={!input.trim() || isTyping}
                className={`
                  w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200
                  ${input.trim() && !isTyping 
                    ? 'bg-white text-black hover:bg-gray-200 shadow-[0_0_15px_rgba(255,255,255,0.1)]' 
                    : 'bg-white/5 text-white/20 cursor-not-allowed'}
                `}
              >
                <ArrowUp className="w-5 h-5" strokeWidth={2.5} />
              </button>
            </div>
          </div>

          <div className="text-center mt-3">
            <p className="text-[10px] text-white/20 font-mono flex items-center justify-center gap-2 tracking-wide">
              <ShieldCheck className="w-3 h-3" /> Encrypted & Private
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
