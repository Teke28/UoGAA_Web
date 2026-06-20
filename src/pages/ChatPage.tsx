import React, { useEffect, useState } from 'react';
import { useChat } from '../hooks/useChat';
import Sidebar from '../components/layout/Sidebar';
import ChatWindow from '../components/chat/ChatWindow';
import ChatInput from '../components/chat/ChatInput';
import { Message } from '../types/chat.types';

export const ChatPage: React.FC = () => {
  const {
    sessions,
    activeSessionId,
    setActiveSessionId,
    createNewSession,
    messagesQuery,
    sendMessage,
    isSendingMessage,
  } = useChat();

  // Collapsing local drawer state
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Hook up to auto-start session workspace if none is active
  useEffect(() => {
    const handleGetOrCreateSession = () => {
      if (!activeSessionId) {
        if (sessions.length > 0) {
          setActiveSessionId(sessions[0].id);
        } else {
          createNewSession('Standard Orientation Session');
        }
      }
    };
    handleGetOrCreateSession();
  }, [activeSessionId, sessions, setActiveSessionId, createNewSession]);

  const { data: messages = [], isLoading: isLoadingMessages } = messagesQuery(activeSessionId);

  const handleSendPrompt = async (text: string) => {
    if (!activeSessionId) return;

    // Prefill the optimistic user message bubble
    const userMsg: Message = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    };

    // Trigger reactive mutation
    await sendMessage({ message: text, sessionId: activeSessionId });
  };

  return (
    <div className="h-screen bg-slate-50 flex flex-col overflow-hidden">
      <div className="flex-1 flex overflow-hidden">
        {/* COLLAPSIBLE SIDEBAR */}
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />

        {/* MIDDLE CHAT WORKSPACE SECTION */}
        <main className="flex-1 flex flex-col min-w-0 bg-slate-50 relative">
          <div className="flex-1 flex flex-col overflow-y-auto">
            <ChatWindow
              messages={messages}
              isLoading={isLoadingMessages}
              isSending={isSendingMessage}
            />
          </div>

          {/* Prompt composer container */}
          <div className="p-4 md:p-6 bg-slate-50 border-t border-slate-200">
            <ChatInput
              onSendMessage={handleSendPrompt}
              disabled={isSendingMessage || isLoadingMessages}
              placeholder="Ask anything! Tap into the University of Gondar AI Workspace..."
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default ChatPage;
