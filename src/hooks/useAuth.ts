import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../store/authStore';
import { authApi } from '../api/apii';
import { toast } from '../components/ui/Toast';
import { parseApiError } from '../utils/validators';
import {
  LoginRequest,
  SignupInitRequest,
  SignupVerifyRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  UpdateProfileRequest,
} from '../types/auth.types';

export function useAuth() {
  const queryClient = useQueryClient();
  const { user, accessToken, isAuthenticated, setAuth, updateUser, clearAuth } = useAuthStore();

  // Login Mutation
  const loginMutation = useMutation({
    mutationFn: (data: LoginRequest) => authApi.login(data),
    onSuccess: (data) => {
      setAuth(data.user, data.access_token, data.refresh_token);
      toast.success('Logged in successfully!');
    },
    onError: (error: any) => {
      const parsed = parseApiError(error);
      toast.error(parsed.message);
    },
  });

  // Google Auth Mutation
  const googleAuthMutation = useMutation({
    mutationFn: (idToken: string) => authApi.googleAuth({ id_token: idToken }),
    onSuccess: (data) => {
      setAuth(data.user, data.access_token, data.refresh_token);
      toast.success('Signed in with Google!');
    },
    onError: (error: any) => {
      const parsed = parseApiError(error);
      toast.error(parsed.message);
    },
  });

  // Signup Initiative Mutation
  const signupInitMutation = useMutation({
    mutationFn: (data: SignupInitRequest) => authApi.signupInit(data),
    onSuccess: () => {
      toast.success('Verification code sent to your academic email!');
    },
    onError: (error: any) => {
      const parsed = parseApiError(error);
      toast.error(parsed.message);
    },
  });

  // Signup Verify Mutation
  const signupVerifyMutation = useMutation({
    mutationFn: (data: SignupVerifyRequest) => authApi.signupVerify(data),
    onSuccess: (data) => {
      setAuth(data.user, data.access_token, data.refresh_token);
      toast.success('Account verified and logged in successfully!');
    },
    onError: (error: any) => {
      const parsed = parseApiError(error);
      toast.error(parsed.message);
    },
  });

  // Forgot Password Mutation
  const forgotPasswordMutation = useMutation({
    mutationFn: (data: ForgotPasswordRequest) => authApi.forgotPassword(data),
    onSuccess: () => {
      toast.success('Password reset code sent to your email!');
    },
    onError: (error: any) => {
      const parsed = parseApiError(error);
      toast.error(parsed.message);
    },
  });

  // Reset Password Mutation
  const resetPasswordMutation = useMutation({
    mutationFn: (data: ResetPasswordRequest) => authApi.resetPassword(data),
    onSuccess: () => {
      toast.success('Password reset successful. Please log in.');
    },
    onError: (error: any) => {
      const parsed = parseApiError(error);
      toast.error(parsed.message);
    },
  });

  // Update Profile Mutation
  const updateProfileMutation = useMutation({
    mutationFn: (data: UpdateProfileRequest) => {
      if (!user?.id) throw new Error('Not logged in');
      return authApi.updateProfile(user.id, data);
    },
    onSuccess: (updatedUser) => {
      updateUser(updatedUser);
      toast.success('Profile updated successfully!');
    },
    onError: (error: any) => {
      const parsed = parseApiError(error);
      toast.error(parsed.message);
    },
  });

  // Avatar Upload Mutation
  const uploadAvatarMutation = useMutation({
    mutationFn: (file: File) => {
      if (!user?.id) throw new Error('Not logged in');
      return authApi.uploadAvatar(user.id, file);
    },
    onSuccess: (data) => {
      updateUser({ avatarUrl: data.avatarUrl });
      toast.success('Avatar uploaded successfully!');
    },
    onError: (error: any) => {
      const parsed = parseApiError(error);
      toast.error(parsed.message);
    },
  });

  const logout = () => {
    clearAuth();
    queryClient.clear();
    toast.info('Logged out.');
  };

  return {
    user,
    accessToken,
    isAuthenticated,
    logout,
    login: loginMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    loginError: loginMutation.error,
    googleAuth: googleAuthMutation.mutate,
    isGoogleAuthPending: googleAuthMutation.isPending,
    signupInit: signupInitMutation.mutate,
    isSigningUpInit: signupInitMutation.isPending,
    signupVerify: signupVerifyMutation.mutate,
    isSigningUpVerify: signupVerifyMutation.isPending,
    forgotPassword: forgotPasswordMutation.mutate,
    isForgotPending: signupInitMutation.isPending,
    resetPassword: resetPasswordMutation.mutate,
    isResetPending: signupVerifyMutation.isPending,
    updateProfile: updateProfileMutation.mutate,
    isUpdatingProfile: updateProfileMutation.isPending,
    uploadAvatar: uploadAvatarMutation.mutate,
    isUploadingAvatar: uploadAvatarMutation.isPending,
  };
}
