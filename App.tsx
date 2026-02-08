
import React, { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import TokenChart from './components/TokenChart';
import { Message, ChatConfig } from './types';
import { DEFAULT_CONFIG, AVAILABLE_MODELS } from './constants';
import { geminiService } from './services/geminiService';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [config, setConfig] = useState<ChatConfig>(DEFAULT_CONFIG);
  const [isLoading, setIsLoading] = useState(false);
  const [inputText, setInputText] = useState('');
  const [currentStreamingText, setCurrentStreamingText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleSend = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMessage: Message = {
      id: uuidv4(),
      role: 'user',
      content: inputText.trim(),
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);
    setCurrentStreamingText('');
    setError(null);

    try {
      const response = await geminiService.sendMessage(
        userMessage.content,
        messages,
        config,
        (chunk) => {
          setCurrentStreamingText(prev => prev + chunk);
        }
      );

      const assistantMessage: Message = {
        id: uuidv4(),
        role: 'assistant',
        content: response,
        timestamp: Date.now(),
      };

      setMessages(prev => [...prev, assistantMessage]);
      setCurrentStreamingText('');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'The Gemini service is temporarily unavailable. Please check your API usage or configuration.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = useCallback(() => {
    if (window.confirm('Are you sure you want to clear this conversation?')) {
      setMessages([]);
      setCurrentStreamingText('');
      setError(null);
    }
  }, []);

  return (
    <div className="flex h-screen w-full bg-[#0d1117] text-[#c9d1d9] overflow-hidden">
      {/* Sidebar - Collapsible */}
      <div className={`transition-all duration-300 ease-in-out border-r border-[#30363d] overflow-hidden flex flex-col ${
        isSidebarOpen ? 'w-80 opacity-100' : 'w-0 opacity-0 pointer-events-none'
      }`}>
        <Sidebar 
          config={config} 
          setConfig={setConfig} 
          onClearChat={handleClearChat} 
        />
        <div className="px-4 pb-4 bg-[#0d1117]">
           <TokenChart messages={messages} />
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative h-full bg-[#0d1117]">
        {/* Header Bar */}
        <header className="flex items-center justify-between p-4 border-b border-[#30363d] bg-[#0d1117]/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-[#30363d] rounded-lg transition-colors text-[#8b949e]"
              title="Toggle Sidebar"
            >
              <i className={`fa-solid ${isSidebarOpen ? 'fa-indent' : 'fa-outdent'} text-lg`}></i>
            </button>
            <div className="flex flex-col">
              <span className="font-bold text-white text-sm">Gemini Chat</span>
              <span className="text-[10px] text-green-500 flex items-center gap-1 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                Connected to {AVAILABLE_MODELS.find(m => m.id === config.model)?.name}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
             <button className="md:hidden p-2 text-[#8b949e]" onClick={handleClearChat}>
               <i className="fa-solid fa-trash-can"></i>
             </button>
          </div>
        </header>

        {/* Error Banner */}
        {error && (
          <div className="bg-red-500/10 border-b border-red-500/20 px-4 py-3 flex items-center justify-between animate-slide-down">
            <div className="flex items-center gap-2 text-red-400 text-sm">
              <i className="fa-solid fa-triangle-exclamation"></i>
              <span>{error}</span>
            </div>
            <button onClick={() => setError(null)} className="text-red-400 hover:text-red-300">
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
        )}

        {/* Chat Message List */}
        <ChatWindow 
          messages={messages} 
          isLoading={isLoading} 
          currentStreamingText={currentStreamingText} 
        />

        {/* Input Section */}
        <div className="p-4 md:p-8 pt-0 w-full max-w-5xl mx-auto">
          <div className="relative group">
            <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-2 focus-within:ring-2 focus-within:ring-blue-500/50 focus-within:border-blue-500 transition-all shadow-xl">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Message Gemini..."
                rows={1}
                className="w-full bg-transparent border-none focus:ring-0 text-[#c9d1d9] resize-none py-3 px-4 max-h-64 overflow-y-auto placeholder-[#484f58]"
                disabled={isLoading}
              />
              <div className="flex items-center justify-between p-2 pt-1 border-t border-[#30363d]/50 mt-1">
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-[#30363d] rounded-lg text-[#8b949e] transition-colors" title="Attach Files">
                    <i className="fa-solid fa-plus"></i>
                  </button>
                  <button className="p-2 hover:bg-[#30363d] rounded-lg text-[#8b949e] transition-colors" title="Formatting Info">
                    <i className="fa-solid fa-circle-info"></i>
                  </button>
                </div>
                
                <button
                  onClick={handleSend}
                  disabled={!inputText.trim() || isLoading}
                  className={`px-5 py-2 rounded-xl flex items-center gap-2 font-semibold transition-all ${
                    !inputText.trim() || isLoading
                      ? 'bg-[#21262d] text-[#484f58] cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20'
                  }`}
                >
                  {isLoading ? (
                    <i className="fa-solid fa-spinner animate-spin"></i>
                  ) : (
                    <i className="fa-solid fa-paper-plane text-xs"></i>
                  )}
                  <span className="hidden sm:inline">{isLoading ? 'Processing' : 'Send'}</span>
                </button>
              </div>
            </div>
            <p className="text-[10px] text-[#484f58] text-center mt-3 tracking-wide">
              Markdown is supported. Use Shift + Enter for new lines.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
