import React, { useRef, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { Message } from '../types';

interface ChatAreaProps {
  messages: Message[];
  input: string;
  setInput: (s: string) => void;
  onSend: () => void;
  isLoading: boolean;
  onSelectMessage: (m: Message) => void;
  selectedMessageId: string | null;
}

const ChatArea: React.FC<ChatAreaProps> = ({ 
  messages, input, setInput, onSend, isLoading, onSelectMessage, selectedMessageId
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 relative">
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-indigo-400" />
            </div>
            <p className="text-center max-w-xs">Start a conversation in your target language to begin your journey!</p>
          </div>
        )}
        
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          const hasFeedback = !!msg.feedback;
          const isSelected = msg.id === selectedMessageId;

          return (
            <div 
              key={msg.id} 
              className={`flex ${isUser ? 'justify-end' : 'justify-start'} group`}
            >
              <div 
                className={`max-w-[85%] md:max-w-[75%] rounded-2xl px-5 py-3 shadow-sm relative transition-all duration-200 cursor-pointer
                  ${isUser 
                    ? 'bg-indigo-600 text-white rounded-br-none hover:bg-indigo-700' 
                    : 'bg-white text-gray-800 rounded-bl-none border border-gray-100'
                  }
                  ${isSelected ? 'ring-2 ring-offset-2 ring-indigo-400' : ''}
                `}
                onClick={() => isUser && onSelectMessage(msg)}
              >
                <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                
                {/* Feedback Indicator Dot */}
                {isUser && hasFeedback && (
                  <div className="absolute -left-2 top-1/2 -translate-y-1/2 -translate-x-full opacity-0 group-hover:opacity-100 transition-opacity pr-2 flex items-center">
                     <span className="text-xs text-gray-400 bg-white px-2 py-1 rounded shadow-sm whitespace-nowrap">View Feedback</span>
                  </div>
                )}
                
                {isUser && hasFeedback && (
                  <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${msg.feedback?.type === 'praise' ? 'bg-green-400' : 'bg-amber-400'}`}></div>
                )}
              </div>
            </div>
          );
        })}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white rounded-2xl rounded-bl-none px-5 py-4 border border-gray-100 shadow-sm flex items-center gap-2">
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto flex items-end gap-2 bg-gray-50 p-2 rounded-xl border border-gray-200 focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
          
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            className="flex-1 bg-transparent border-none focus:ring-0 resize-none max-h-32 py-2 pl-2 text-gray-700 placeholder-gray-400"
            rows={1}
            style={{ minHeight: '44px' }}
          />
          
          <button 
            onClick={onSend}
            disabled={!input.trim() || isLoading}
            className={`p-2 rounded-lg transition-all duration-200 ${
              input.trim() && !isLoading
                ? 'bg-indigo-600 text-white shadow-md hover:bg-indigo-700 transform hover:-translate-y-0.5' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <p className="text-center text-xs text-gray-400 mt-2">
          AI can make mistakes. Review generated information.
        </p>
      </div>
    </div>
  );
};

export default ChatArea;