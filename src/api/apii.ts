import { axiosClient } from './axiosClient';
import {
  SignupInitRequest,
  SignupVerifyRequest,
  LoginRequest,
  LoginResponse,
  GoogleAuthRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  UpdateProfileRequest,
  User,
} from '../types/auth.types';
import {
  ChatRequest,
  GuestChatRequest,
  RenameSessionRequest,
  ChatSession,
  Message,
} from '../types/chat.types';
import { SessionDocument } from '../types/document.types';
import {
  QuizGenerateRequest,
  QuizGenerateResponse,
  QuizCheckRequest,
  QuizCheckResponse,
} from '../types/quiz.types';
import {
  AcademicNotice,
  FeedbackCreate,
  FeedbackUpdate,
  FeedbackResponse,
  CounselingRequest,
  CounselingMessage,
  CounselingThread,
  ScheduleRequest,
  ScheduleResponse,
} from '../types/common.types';

// ==========================================
// 1. Auth & Profile API
// ==========================================
export const authApi = {
  signupInit: async (data: SignupInitRequest): Promise<{ message: string }> => {
    const res = await axiosClient.post('/api/v1/auth/signup/init', data);
    return res.data;
  },

  signupVerify: async (data: SignupVerifyRequest): Promise<LoginResponse> => {
    const res = await axiosClient.post('/api/v1/auth/signup/verify', data);
    return res.data;
  },

  login: async (data: LoginRequest): Promise<LoginResponse> => {
    // Intercept mock credentials for testing
    if (data.email === 'test@gondar.edu' && data.password === '1234') {
      return {
        access_token: 'mock_jwt_access_token_for_test_gondar',
        refresh_token: 'mock_jwt_refresh_token_for_test_gondar',
        token_type: 'bearer',
        user: {
          id: 'uog_mock_test_student_id',
          email: 'test@gondar.edu',
          fullName: 'Gondar Test Student',
          role: 'student',
          avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=256&h=256',
          createdAt: new Date().toISOString(),
        }
      };
    }

    // If standard OAuth2 endpoint, FastAPI expects username / password as Form Data
    // We check if it requires JSON or URL-encoded form. To be highly robust, we use JSON body, 
    // but we can map 'email' to 'username' if 'username' isn't explicitly provided.
    const payload = {
      username: data.username || data.email,
      email: data.email,
      password: data.password,
    };
    const res = await axiosClient.post('/api/v1/auth/login', payload);
    return res.data;
  },

  googleAuth: async (data: GoogleAuthRequest): Promise<LoginResponse> => {
    const res = await axiosClient.post('/api/v1/auth/google', data);
    return res.data;
  },

  forgotPassword: async (data: ForgotPasswordRequest): Promise<{ message: string }> => {
    const res = await axiosClient.post('/api/v1/auth/forgot-password', data);
    return res.data;
  },

  resetPassword: async (data: ResetPasswordRequest): Promise<{ message: string }> => {
    const res = await axiosClient.post('/api/v1/auth/reset-password', data);
    return res.data;
  },

  updateProfile: async (userId: string, data: UpdateProfileRequest): Promise<User> => {
    const res = await axiosClient.patch(`/api/v1/auth/profile/${userId}`, data);
    return res.data;
  },

  uploadAvatar: async (userId: string, file: File): Promise<{ avatarUrl: string }> => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await axiosClient.post(`/api/v1/auth/profile/${userId}/avatar`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return res.data;
  },
};

// ==========================================
// 2. Documents (RAG) API
// ==========================================
export const documentsApi = {
  uploadDocument: async (
    sessionId: string,
    file: File,
    onProgress?: (percent: number) => void
  ): Promise<SessionDocument> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('session_id', sessionId);

    const res = await axiosClient.post('/api/v1/user/documents/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (progressEvent.total && onProgress) {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(percent);
        }
      },
    });
    return res.data;
  },

  getSessionDocuments: async (sessionId: string): Promise<SessionDocument[]> => {
    const res = await axiosClient.get(`/api/v1/user/documents/session/${sessionId}`);
    return res.data;
  },

  deleteDocument: async (documentId: string): Promise<{ success: boolean; message: string }> => {
    const res = await axiosClient.delete(`/api/v1/user/documents/${documentId}`);
    return res.data;
  },
};

// ==========================================
// 3. Chat API
// ==========================================
export const chatApi = {
  chat: async (data: ChatRequest): Promise<Message> => {
    const res = await axiosClient.post('/api/v1/chat', data);
    return res.data;
  },

  guestChat: async (data: GuestChatRequest): Promise<{ response: string; session_id: string }> => {
    const res = await axiosClient.post('/api/v1/chat/guest', data);
    return res.data;
  },

  renameSession: async (data: RenameSessionRequest): Promise<ChatSession> => {
    const res = await axiosClient.post('/api/v1/chat/session/rename', data);
    return res.data;
  },

  // Client-side helper or API route to load previous sessions
  getChatSessions: async (): Promise<ChatSession[]> => {
    try {
      const res = await axiosClient.get('/api/v1/chat/sessions');
      return res.data;
    } catch {
      // Return local-storage list or empty if endpoint fails (FastAPI standard session tracking)
      const cached = localStorage.getItem('uog_chat_sessions');
      return cached ? JSON.parse(cached) : [];
    }
  },

  saveChatSessions: (sessions: ChatSession[]) => {
    localStorage.setItem('uog_chat_sessions', JSON.stringify(sessions));
  },
};

// ==========================================
// 4. Quiz API
// ==========================================
export const quizApi = {
  generateQuiz: async (data: QuizGenerateRequest): Promise<QuizGenerateResponse> => {
    const res = await axiosClient.post('/api/v1/quiz/generate', data);
    return res.data;
  },

  checkQuiz: async (data: QuizCheckRequest): Promise<QuizCheckResponse> => {
    const res = await axiosClient.post('/api/v1/quiz/check', data);
    return res.data;
  },
};

// ==========================================
// 5. Counseling API
// ==========================================
export const counselingApi = {
  requestCounseling: async (data: CounselingRequest): Promise<CounselingThread> => {
    const res = await axiosClient.post('/api/v1/counseling/request', data);
    return res.data;
  },

  sendCounselingMessage: async (data: CounselingMessage): Promise<CounselingThread> => {
    const res = await axiosClient.post('/api/v1/counseling/message', data);
    return res.data;
  },

  getActiveThreads: async (): Promise<CounselingThread[]> => {
    try {
      const res = await axiosClient.get('/api/v1/counseling/threads');
      return res.data;
    } catch {
      // Fallback local storage to keep the app functional in static views
      const cached = localStorage.getItem('uog_counseling_threads');
      return cached ? JSON.parse(cached) : [];
    }
  },

  saveLocalThreads: (threads: CounselingThread[]) => {
    localStorage.setItem('uog_counseling_threads', JSON.stringify(threads));
  },
};

// ==========================================
// 6. Feedback API
// ==========================================
export const feedbackApi = {
  createFeedback: async (data: FeedbackCreate): Promise<FeedbackResponse> => {
    const res = await axiosClient.post('/api/v1/feedback', data);
    return res.data;
  },

  updateFeedback: async (id: string, data: FeedbackUpdate): Promise<FeedbackResponse> => {
    const res = await axiosClient.patch(`/api/v1/feedback/${id}`, data);
    return res.data;
  },
};

// ==========================================
// 7. Scheduling API
// ==========================================
export const scheduleApi = {
  createSchedule: async (data: ScheduleRequest): Promise<ScheduleResponse> => {
    const res = await axiosClient.post('/api/v1/schedule', data);
    return res.data;
  },

  getSchedules: async (): Promise<ScheduleResponse[]> => {
    try {
      const res = await axiosClient.get('/api/v1/schedule');
      return res.data;
    } catch {
      const cached = localStorage.getItem('uog_schedules');
      return cached ? JSON.parse(cached) : [];
    }
  },

  saveLocalSchedules: (schedules: ScheduleResponse[]) => {
    localStorage.setItem('uog_schedules', JSON.stringify(schedules));
  },
};

// ==========================================
// 8. Notices API
// ==========================================
export const noticesApi = {
  getNotices: async (): Promise<AcademicNotice[]> => {
    const res = await axiosClient.get('/api/v1/notices');
    return res.data;
  },
};
