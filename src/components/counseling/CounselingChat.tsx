import React, { useState, useRef, useEffect } from 'react';
import { CounselingThread } from '../../types/common.types';
import { Button } from '../ui/Button';
import { MessageSquare, HeartHandshake, Send, Clock, UserPlus } from 'lucide-react';
import { formatDate } from '../../utils/formatDate';

interface CounselingChatProps {
  thread: CounselingThread;
  onSendMessage: (message: string) => void;
  isSending?: boolean;
}

export const CounselingChat: React.FC<CounselingChatProps> = ({
  thread,
  onSendMessage,
  isSending = false,
}) => {
  const [inputText, setInputText] = useState('');
  const msgEndRef = useRef<HTMLDivElement>(null);

  const handleSend = () => {
    if (inputText.trim() && !isSending) {
      onSendMessage(inputText.trim());
      setInputText('');
    }
  };

  useEffect(() => {
    msgEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [thread.messages, isSending]);

  return (
    <div className="flex flex-col h-[550px] bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm">
      {/* Header Info */}
      <div className="px-5 py-4 border-b border-stone-150 bg-stone-900 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-amber-600 p-2 rounded-lg">
            <HeartHandshake className="h-4 w-4" />
          </div>
          <div>
            <h4 className="text-xs md:text-sm font-bold truncate max-w-[200px]">{thread.topic}</h4>
            <span className="text-[10px] text-stone-400 block font-semibold truncate max-w-[200px]">{thread.description}</span>
          </div>
        </div>

        {/* Status code badge */}
        <div>
          {thread.status === 'pending' && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-500 border border-amber-500/15 px-2.5 py-0.5 rounded-full">
              <Clock className="h-3 w-3" /> Pending Ticket
            </span>
          )}
          {thread.status === 'active' && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-green-500/10 text-green-500 border border-green-500/15 px-2.5 py-0.5 rounded-full">
              <UserPlus className="h-3 w-3 animate-pulse" /> Active Counsel
            </span>
          )}
          {thread.status === 'resolved' && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-stone-500/10 text-stone-400 border border-stone-500/15 px-2.5 py-0.5 rounded-full">
              Resolved
            </span>
          )}
        </div>
      </div>

      {/* Messages Thread list */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50/50">
        {thread.messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center p-6 text-center">
            <HeartHandshake className="h-10 w-10 text-stone-300 mb-2" />
            <h5 className="text-xs font-bold text-stone-700">Awaiting response</h5>
            <p className="text-[11px] text-stone-400 mt-1 max-w-xs">
              No messages yet in this support channel. Send a supplementary message below to provide additional course context.
            </p>
          </div>
        ) : (
          thread.messages.map((msg) => {
            const isStudent = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex flex-col gap-1 max-w-[80%] ${
                  isStudent ? 'ml-auto items-end' : 'mr-auto items-start'
                }`}
              >
                <div
                  className={`px-4 py-2.5 rounded-xl text-xs leading-relaxed ${
                    isStudent
                      ? 'bg-amber-600 text-white font-semibold rounded-br-none shadow-sm'
                      : 'bg-white text-stone-700 rounded-bl-none border border-stone-200'
                  }`}
                >
                  {msg.content}
                </div>
                <div className="flex items-center gap-1 text-[9px] text-stone-400 font-medium px-1">
                  <span>{isStudent ? 'You' : 'Academic Counselor'}</span>
                  <span>•</span>
                  <span>{formatDate(msg.timestamp)}</span>
                </div>
              </div>
            );
          })
        )}
        <div ref={msgEndRef} />
      </div>

      {/* Message composer input */}
      <div className="p-3 bg-white border-t border-stone-150 flex items-center gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend();
          }}
          disabled={isSending}
          placeholder="Type message to academic counselor..."
          className="flex-1 border border-stone-200 rounded-xl px-4 py-2 text-xs focus:ring-1 focus:ring-amber-500 outline-none"
        />
        <Button
          onClick={handleSend}
          disabled={!inputText.trim() || isSending}
          variant="primary"
          size="sm"
          className="rounded-xl px-4 py-2 text-xs font-bold flex items-center justify-center"
        >
          <Send className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
};

export default CounselingChat;
