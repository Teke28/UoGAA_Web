import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useSessionStore } from '../store/sessionStore';
import { useAuthStore } from '../store/authStore';
import { chatApi } from '../api/apii';
import { toast } from '../components/ui/Toast';
import { ChatSession, Message } from '../types/chat.types';

export function useChat() {
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuthStore();
  const {
    activeSessionId,
    sessions,
    setActiveSessionId,
    setSessions,
    addSession,
    renameSessionInStore,
    removeSessionFromStore,
  } = useSessionStore();

  // Load chat sessions (authenticated only)
  const sessionsQuery = useQuery({
    queryKey: ['chatSessions'],
    queryFn: async () => {
      if (!isAuthenticated) return [];
      const data = await chatApi.getChatSessions();
      setSessions(data);
      chatApi.saveChatSessions(data);
      return data;
    },
    enabled: isAuthenticated,
  });

  // Load message logs of a specific session from backend or localStorage
  const messagesQueryName = (sid: string) => ['chatMessages', sid];
  
  const messagesQuery = (sessionId: string | null) =>
    useQuery({
      queryKey: messagesQueryName(sessionId || ''),
      queryFn: async (): Promise<Message[]> => {
        if (!sessionId) return [];
        // Since getMessages endpoint might not be explicitly listed, we poll local historical buffers
        // alongside making a mock call or fetching history from the server if standard.
        // Let's implement full persistent histories per session.
        const cached = localStorage.getItem(`uog_messages_${sessionId}`);
        if (cached) {
          return JSON.parse(cached);
        }
        return [];
      },
      enabled: !!sessionId,
    });

  // Rename Mutation
  const renameMutation = useMutation({
    mutationFn: (payload: { session_id: string; title: string }) =>
      chatApi.renameSession(payload),
    onSuccess: (updatedSession) => {
      renameSessionInStore(updatedSession.id, updatedSession.title);
      queryClient.invalidateQueries({ queryKey: ['chatSessions'] });
      toast.success('Session renamed!');
    },
    onError: () => {
      toast.error('Failed to rename session.');
    },
  });

  // Chat/Send message Mutation (Auth context)
  const sendMessageMutation = useMutation({
    mutationFn: async (payload: { message: string; sessionId: string }): Promise<Message> => {
      // 1. Send to server
      const assistantResponse = await chatApi.chat({
        session_id: payload.sessionId,
        message: payload.message,
      });
      return assistantResponse;
    },
    onSuccess: (assistantMsg, variables) => {
      const sessionId = variables.sessionId;
      const userMsg: Message = {
        id: `usr_${Date.now()}`,
        sender: 'user',
        content: variables.message,
        timestamp: new Date().toISOString(),
      };

      // Query-wide updates
      const qKey = messagesQueryName(sessionId);
      const previousMessages = queryClient.getQueryData<Message[]>(qKey) || [];
      const updatedMessages = [...previousMessages, userMsg, assistantMsg];
      queryClient.setQueryData(qKey, updatedMessages);
      localStorage.setItem(`uog_messages_${sessionId}`, JSON.stringify(updatedMessages));
    },
    onError: (error: any) => {
      toast.error('Failed to send message: ' + (error?.response?.data?.detail || error?.message || 'Server error'));
    },
  });

  // Guest Chat/Send message Mutation
  const guestChatMutation = useMutation({
    mutationFn: async (payload: { message: string; sessionId: string | null }) => {
      const res = await chatApi.guestChat({
        message: payload.message,
        session_id: payload.sessionId || undefined,
      });
      return res;
    },
    onSuccess: (data, variables) => {
      const currentSessionId = variables.sessionId || data.session_id;
      if (!variables.sessionId) {
        setActiveSessionId(currentSessionId);
      }

      const userMsg: Message = {
        id: `usr_${Date.now()}`,
        sender: 'user',
        content: variables.message,
        timestamp: new Date().toISOString(),
      };

      const assistantMsg: Message = {
        id: `ast_${Date.now()}`,
        sender: 'assistant',
        content: data.response,
        timestamp: new Date().toISOString(),
      };

      const qKey = messagesQueryName(currentSessionId);
      const previousMessages = queryClient.getQueryData<Message[]>(qKey) || [];
      const updatedMessages = [...previousMessages, userMsg, assistantMsg];
      queryClient.setQueryData(qKey, updatedMessages);
      localStorage.setItem(`uog_messages_${currentSessionId}`, JSON.stringify(updatedMessages));
    },
    onError: (error: any) => {
      toast.error('Guest chat error: ' + (error?.response?.data?.detail || error?.message || 'Server error'));
    },
  });

  // Client-side helper: Create clear new session
  const createNewSession = (customTitle?: string): string => {
    const newId = `sess_${Date.now()}`;
    const newSession: ChatSession = {
      id: newId,
      title: customTitle || `New Chat Session ${sessions.length + 1}`,
      createdAt: new Date().toISOString(),
    };

    addSession(newSession);
    const updatedSessions = [newSession, ...sessions];
    chatApi.saveChatSessions(updatedSessions);
    setActiveSessionId(newId);
    
    // Seed empty message container
    queryClient.setQueryData(messagesQueryName(newId), []);
    localStorage.setItem(`uog_messages_${newId}`, JSON.stringify([]));
    
    return newId;
  };

  const deleteSession = (sessionId: string) => {
    removeSessionFromStore(sessionId);
    const updated = sessions.filter((s) => s.id !== sessionId);
    chatApi.saveChatSessions(updated);
    
    // Clear caches
    queryClient.removeQueries({ queryKey: messagesQueryName(sessionId) });
    localStorage.removeItem(`uog_messages_${sessionId}`);
    localStorage.removeItem(`uog_documents_${sessionId}`);
    
    toast.success('Session deleted.');
  };

  // Helper inside components: push client side message manually in loading states
  const addManualMessageToHistory = (sessionId: string, message: Message) => {
    const qKey = messagesQueryName(sessionId);
    const prev = queryClient.getQueryData<Message[]>(qKey) || [];
    const nw = [...prev, message];
    queryClient.setQueryData(qKey, nw);
    localStorage.setItem(`uog_messages_${sessionId}`, JSON.stringify(nw));
  };

  return {
    sessions,
    activeSessionId,
    setActiveSessionId,
    sessionsQuery,
    messagesQuery,
    createNewSession,
    deleteSession,
    addManualMessageToHistory,
    renameSession: renameMutation.mutate,
    isRenaming: renameMutation.isPending,
    sendMessage: sendMessageMutation.mutateAsync,
    isSendingMessage: sendMessageMutation.isPending,
    sendGuestMessage: guestChatMutation.mutateAsync,
    isSendingGuestMessage: guestChatMutation.isPending,
  };
}
