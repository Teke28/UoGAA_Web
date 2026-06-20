import React from 'react';
import { Message } from '../../types/chat.types';
import { Avatar } from '../ui/Avatar';
import { formatDate } from '../../utils/formatDate';
import { useAuthStore } from '../../store/authStore';
import { Sparkles } from 'lucide-react';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const { user } = useAuthStore();
  const isUser = message.sender === 'user';

  return (
    <div className={`flex gap-4 p-4 rounded-xl transition-colors ${
      isUser
        ? 'bg-amber-50/60 border border-amber-100/80'
        : 'bg-white border border-stone-100 shadow-sm'
    }`}>
      {/* Avatar */}
      <div className="flex-shrink-0 mt-0.5">
        {isUser ? (
          <Avatar src={user?.avatarUrl} fullName={user?.fullName || 'Student'} size="sm" />
        ) : (
          <div className="h-8 w-8 rounded-full bg-stone-900 flex items-center justify-center border border-stone-700 shadow-inner">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 space-y-1.5 overflow-hidden">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-stone-800">
            {isUser ? user?.fullName || 'Student User' : 'UoGAA Academic Assistant'}
          </span>
          <span className="text-[10px] text-stone-400 font-medium">
            {formatDate(message.timestamp)}
          </span>
          {!isUser && (
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-stone-900 text-amber-400 border border-stone-700 uppercase tracking-wider">
              <Sparkles className="h-2.5 w-2.5 animate-pulse" /> context RAG
            </span>
          )}
        </div>
        <div className="text-sm leading-relaxed text-stone-700 whitespace-pre-wrap selection:bg-amber-100">
          {message.content}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;