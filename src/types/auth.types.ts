export interface User {
  id: string;
  email: string;
  fullName: string;
  avatarUrl?: string;
  role?: string;
  createdAt?: string;
}

export interface SignupInitRequest {
  email: string;
}

export interface SignupVerifyRequest {
  email: string;
  code: string; // OTP code
  fullName: string;
  password?: string;
}

export interface LoginRequest {
  username?: string; // FastAPI uses 'username' if OAuth2 standard is selected, or email
  email?: string;
  password?: string;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  user: User;
}

export interface GoogleAuthRequest {
  id_token: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  email: string;
  code: string;
  password?: string;
}

export interface RefreshRequest {
  refresh_token: string;
}

export interface UpdateProfileRequest {
  fullName?: string;
  password?: string;
}
