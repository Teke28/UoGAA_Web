export interface QuizGenerateRequest {
  session_id: string;
  topic?: string;
  difficulty: 'easy' | 'medium' | 'hard';
  num_questions: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
}

export interface QuizGenerateResponse {
  quiz_id: string;
  title: string;
  questions: QuizQuestion[];
}

export interface QuizAnswer {
  question_id: string;
  selected_option: string;
}

export interface QuizCheckRequest {
  quiz_id: string;
  answers: QuizAnswer[];
}

export interface QuizQuestionFeedback {
  question_id: string;
  correct_option: string;
  is_correct: boolean;
  explanation: string;
}

export interface QuizCheckResponse {
  score: number;
  total_questions: number;
  feedbacks: QuizQuestionFeedback[];
}
