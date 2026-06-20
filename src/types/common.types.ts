export interface ValidationError {
  loc: (string | number)[];
  msg: string;
  type: string;
}

export interface HTTPValidationError {
  detail?: ValidationError[];
}

export interface ApiError {
  message: string;
  errors?: Record<string, string>;
  status?: number;
}

export interface AcademicNotice {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  category?: 'exam' | 'general' | 'holiday' | 'assignment';
}

export interface FeedbackCreate {
  rating: number;
  comments: string;
  category: string;
}

export interface FeedbackUpdate {
  rating?: number;
  comments?: string;
  category?: string;
}

export interface FeedbackResponse extends FeedbackCreate {
  id: string;
  user_id: string;
  createdAt: string;
}

export interface CounselingRequest {
  id?: string;
  topic: string;
  description: string;
}

export interface CounselingMessage {
  session_id: string;
  message: string;
}

export interface CounselingThread {
  id: string;
  topic: string;
  description: string;
  status: 'pending' | 'active' | 'resolved';
  createdAt: string;
  messages: {
    id: string;
    sender: 'user' | 'counselor';
    content: string;
    timestamp: string;
  }[];
}

export interface ScheduleRequest {
  title: string;
  description: string;
  dateTime: string;
  type: 'exam' | 'class' | 'study_group' | 'other';
}

export interface ScheduleResponse {
  id: string;
  title: string;
  description: string;
  dateTime: string;
  type: string;
  createdAt: string;
}
