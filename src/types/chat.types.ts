export interface Message {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
}

export interface ChatRequest {
  session_id: string;
  message: string;
}

export interface GuestChatRequest {
  message: string;
  session_id?: string;
}

export interface RenameSessionRequest {
  session_id: string;
  title: string;
}
