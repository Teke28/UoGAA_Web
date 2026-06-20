import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useChat } from '../hooks/useChat';
import ChatWindow from '../components/chat/ChatWindow';
import ChatInput from '../components/chat/ChatInput';
import { Sparkles, ArrowRight, CornerDownRight, ShieldAlert } from 'lucide-react';
import { Message } from '../types/chat.types';

export const GuestChatPage: React.FC = () => {
  const {
    activeSessionId,
    setActiveSessionId,
    messagesQuery,
    sendGuestMessage,
    isSendingGuestMessage,
    createNewSession,
  } = useChat();

  const [guestSessionId, setGuestSessionId] = useState<string | null>(activeSessionId);

  // Initialize a guest workspace if none exists
  useEffect(() => {
    if (!guestSessionId) {
      const newId = `guest_sess_${Date.now()}`;
      setGuestSessionId(newId);
      setActiveSessionId(newId);
      localStorage.setItem(`uog_messages_${newId}`, JSON.stringify([]));
    }
  }, [guestSessionId, setActiveSessionId]);

  const { data: messages = [] } = messagesQuery(guestSessionId);

  const handleSendPrompt = async (text: string) => {
    if (!guestSessionId) return;

    // Prefill user message instantly to render bubble
    const userMsg: Message = {
      id: `u_${Date.now()}`,
      sender: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    };

    // Send to guest prompt proxy
    await sendGuestMessage({ message: text, sessionId: guestSessionId });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">

      {/* Guest registration prompt banner */}
      <div className="bg-amber-600 text-white py-3 px-4 shadow-inner text-xs font-bold uppercase tracking-wider flex flex-col sm:flex-row items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 shrink-0 animate-pulse text-amber-200" />
          <span>You are interfacing as a Guest. Sign up to save logs and index custom course materials.</span>
        </div>
        <Link
          to="/signup"
          className="bg-stone-900 border border-stone-800 text-white px-3.5 py-1.5 rounded-lg text-[10px] font-black uppercase inline-flex items-center gap-1 hover:bg-stone-850 active:scale-95 transition-all w-full sm:w-auto text-center justify-center cursor-pointer"
        >
          Create Student Account <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      {/* Primary chat workspace container */}
      <div className="flex-1 max-w-5xl w-full mx-auto flex flex-col overflow-hidden max-h-[calc(100vh-7rem)]">
        <div className="flex-1 flex flex-col overflow-y-auto">
          <ChatWindow
            messages={messages}
            isSending={isSendingGuestMessage}
            isLoading={false}
          />
        </div>

        {/* Floating prompt box */}
        <div className="p-4 md:p-6 bg-white border-t border-stone-150">
          <ChatInput
            onSendMessage={handleSendPrompt}
            disabled={isSendingGuestMessage}
            placeholder="Type your guest prompt here..."
          />
        </div>
      </div>
    </div>
  );
};

export default GuestChatPage;
