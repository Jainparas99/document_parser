
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';

interface ChatViewProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  selectedDocsCount: number;
}

const ChatView: React.FC<ChatViewProps> = ({ messages, onSendMessage, selectedDocsCount }) => {
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Smart Document Assistant</h2>
          <p className="text-xs text-slate-500 font-medium flex items-center gap-2">
            <span className="flex h-1.5 w-1.5 rounded-full bg-green-500"></span>
            Context: {selectedDocsCount > 0 ? `${selectedDocsCount} documents selected` : 'All uploaded documents'}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all">
            <i className="fas fa-eraser"></i>
          </button>
          <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all">
            <i className="fas fa-download"></i>
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-60">
            <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-500 mb-6 animate-pulse">
              <i className="fas fa-robot text-4xl"></i>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Ask anything about your docs</h3>
            <p className="max-w-md text-slate-500 leading-relaxed">
              "Summarize the key financial findings," "What are the termination clauses?" or "Who are the parties involved?"
            </p>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold ${
                  msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  {msg.role === 'user' ? 'ME' : <i className="fas fa-robot"></i>}
                </div>
                <div>
                  <div className={`p-4 rounded-2xl shadow-sm border ${
                    msg.role === 'user' 
                      ? 'bg-indigo-600 text-white border-indigo-500' 
                      : 'bg-white text-slate-800 border-slate-100'
                  }`}>
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                  </div>
                  <div className={`mt-1.5 flex items-center gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {msg.role === 'assistant' && (
                      <div className="flex gap-2">
                        <button className="text-[10px] text-slate-400 hover:text-indigo-600 font-medium">Copy</button>
                        <button className="text-[10px] text-slate-400 hover:text-indigo-600 font-medium">Helpful?</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div className="p-6 border-t border-slate-100 bg-slate-50/50">
        <form onSubmit={handleSubmit} className="relative max-w-4xl mx-auto">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            placeholder="Type your question here... (Shift+Enter for newline)"
            className="w-full pl-4 pr-16 py-4 bg-white border border-slate-200 rounded-2xl shadow-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none text-sm resize-none custom-scrollbar min-h-[60px]"
            rows={2}
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="absolute right-3 bottom-3 w-10 h-10 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl shadow-md flex items-center justify-center transition-all active:scale-95"
          >
            <i className="fas fa-paper-plane"></i>
          </button>
        </form>
        <p className="text-[10px] text-center text-slate-400 mt-4 font-medium uppercase tracking-widest">
          Powered by Gemini 3.0 Pro Intelligence
        </p>
      </div>
    </div>
  );
};

export default ChatView;
