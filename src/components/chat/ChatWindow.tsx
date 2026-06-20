import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Message } from '../../types/chat.types';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';
import { ArrowDown, Sparkles } from 'lucide-react';

interface ChatWindowProps {
  messages: Message[];
  isLoading?: boolean;
  isSending?: boolean;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  messages,
  isLoading = false,
  isSending = false,
}) => {
  const scrollTargetRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [showScrollButton, setShowScrollButton] = useState(false);

  const scrollToBottom = useCallback((behavior: ScrollBehavior = 'smooth') => {
    scrollTargetRef.current?.scrollIntoView({ behavior });
  }, []);

  useEffect(() => {
    if (!isLoading) scrollToBottom();
  }, [messages, isSending, isLoading, scrollToBottom]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const handleScroll = () => {
      const distanceFromBottom = container.scrollHeight - container.scrollTop - container.clientHeight;
      setShowScrollButton(distanceFromBottom > 120);
    };
    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  if (isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-stone-50">
        <div className="flex gap-1.5 mb-4">
          <span className="h-2 w-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="h-2 w-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="h-2 w-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
        <p className="text-sm font-semibold text-stone-500 uppercase tracking-widest">
          Loading Conversation Logs...
        </p>
        <p className="text-xs text-stone-400 mt-1">
          Retrieving session context from Gondar secure vaults.
        </p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative flex-1 overflow-y-auto px-4 md:px-8 py-6">
      {messages.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center p-6 select-none leading-relaxed">
          
          <h2 className="text-base font-bold text-stone-700">
            Welcome to your University of Gondar Academic Assistant
          </h2>
        </div>
      ) : (
        <div className="space-y-6 max-w-4xl mx-auto">
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          {isSending && <TypingIndicator />}
          <div ref={scrollTargetRef} />
        </div>
      )}

      {showScrollButton && (
        <button
          onClick={() => scrollToBottom()}
          className="fixed bottom-24 right-6 z-10 flex items-center justify-center w-9 h-9 rounded-full bg-amber-500 hover:bg-amber-600 text-white shadow-lg transition-colors"
          aria-label="Scroll to latest message"
        >
          <ArrowDown className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

export default ChatWindow;