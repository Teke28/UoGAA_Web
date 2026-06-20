import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid academic email address'),
  password: z.string().min(4, 'Password must be at least 4 characters long'),
});

export const signupInitSchema = z.object({
  email: z.string().email('Please enter a valid academic email address'),
});

export const signupVerifySchema = z.object({
  email: z.string().email('Please enter a valid academic email address'),
  code: z.string().min(4, 'Verification code must be at least 4 characters'),
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid academic email address'),
});

export const resetPasswordSchema = z.object({
  email: z.string().email('Please enter a valid academic email address'),
  code: z.string().min(4, 'Code must be at least 4 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const profileSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters').optional().or(z.string().length(0)),
});

export const feedbackSchema = z.object({
  rating: z.number().min(1, 'Please select a rating').max(5),
  category: z.string().min(1, 'Please select a category'),
  comments: z.string().min(10, 'Feedback must be at least 10 characters long'),
});

export const counselingRequestSchema = z.object({
  topic: z.string().min(3, 'Topic must be at least 3 characters'),
  description: z.string().min(10, 'Please describe your request in at least 10 characters'),
});

export const scheduleSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(5, 'Description must be at least 5 characters'),
  dateTime: z.string().min(1, 'Please select a date and time'),
  type: z.enum(['exam', 'class', 'study_group', 'other']),
});

/**
 * Normalizes HTTPValidationError (FastAPI structure) into field-level errors
 * usable by react-hook-form setError(), and a general error message for Toast notification.
 */
export function parseApiError(error: any): { message: string; fieldErrors: Record<string, string> } {
  let message = 'An unexpected error occurred';
  const fieldErrors: Record<string, string> = {};

  if (error?.response?.data) {
    const data = error.response.data;

    // Standard HTTPValidationError array
    if (data.detail && Array.isArray(data.detail)) {
      message = 'Validation failed. Please check the input fields.';
      data.detail.forEach((err: any) => {
        if (err.loc && Array.isArray(err.loc)) {
          const fieldName = err.loc[err.loc.length - 1];
          if (fieldName && typeof fieldName === 'string') {
            fieldErrors[fieldName] = err.msg;
          }
        }
      });
    } else if (typeof data.detail === 'string') {
      message = data.detail;
    } else if (data.message) {
      message = data.message;
    } else if (data.error) {
      message = data.error;
    }
  } else if (error?.message) {
    message = error.message;
  }

  return { message, fieldErrors };
}
