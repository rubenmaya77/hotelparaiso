
import React, { useRef, useEffect } from 'react';
import { Message } from '../types';
import MarkdownMessage from './MarkdownMessage';

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
  currentStreamingText: string;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading, currentStreamingText }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, currentStreamingText]);

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-8 md:px-8 space-y-8 max-w-5xl mx-auto w-full">
      {messages.length === 0 && (
        <div className="h-full flex flex-col items-center justify-center text-[#8b949e] space-y-6 text-center animate-fade-in">
          <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center">
            <i className="fa-solid fa-wand-magic-sparkles text-4xl text-blue-500"></i>
          </div>
          <div>
            <p className="text-2xl font-semibold text-white">How can I help you today?</p>
            <p className="text-sm mt-2 opacity-70">Ask me anything from code review to creative writing.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-xl text-sm">
            <button className="bg-[#161b22] border border-[#30363d] p-4 rounded-xl hover:border-blue-500/50 transition-all text-left group">
              <span className="block font-medium text-white group-hover:text-blue-400">Software Architecture</span>
              <span className="text-xs opacity-60">Design a scalable microservices architecture.</span>
            </button>
            <button className="bg-[#161b22] border border-[#30363d] p-4 rounded-xl hover:border-blue-500/50 transition-all text-left group">
              <span className="block font-medium text-white group-hover:text-blue-400">Content Creation</span>
              <span className="text-xs opacity-60">Write an engaging thread about AI trends.</span>
            </button>
          </div>
        </div>
      )}

      {messages.map((msg) => (
        <div key={msg.id} className={`flex gap-4 group animate-fade-in ${msg.role === 'assistant' ? '' : 'flex-row-reverse'}`}>
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 shadow-lg ${
            msg.role === 'assistant' ? 'bg-blue-600' : 'bg-[#30363d]'
          }`}>
            <i className={`fa-solid ${msg.role === 'assistant' ? 'fa-robot' : 'fa-user'} text-white text-[12px]`}></i>
          </div>
          
          <div className={`flex flex-col max-w-[85%] ${msg.role === 'assistant' ? '' : 'items-end'}`}>
            <div className={`rounded-2xl px-5 py-3 shadow-sm ${
              msg.role === 'assistant' 
                ? 'bg-[#161b22] border border-[#30363d] text-[#c9d1d9]' 
                : 'bg-blue-600 text-white'
            }`}>
              <MarkdownMessage content={msg.content} />
            </div>
            <div className={`mt-2 flex items-center gap-3 text-[10px] opacity-0 group-hover:opacity-60 transition-opacity ${
              msg.role === 'assistant' ? 'pl-1' : 'pr-1'
            }`}>
              <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              {msg.role === 'assistant' && (
                <button className="hover:text-blue-400"><i className="fa-regular fa-copy"></i></button>
              )}
            </div>
          </div>
        </div>
      ))}

      {(isLoading || currentStreamingText) && (
        <div className="flex gap-4 animate-fade-in">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0 mt-1 shadow-lg">
            <i className="fa-solid fa-robot text-white text-[12px]"></i>
          </div>
          <div className="max-w-[85%] rounded-2xl px-5 py-3 bg-[#161b22] border border-[#30363d] text-[#c9d1d9] shadow-sm">
            {currentStreamingText ? (
              <MarkdownMessage content={currentStreamingText} />
            ) : (
              <div className="flex gap-1 items-center h-6">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatWindow;
