import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { loginSchema } from '../utils/validators';
import { useAuth } from '../hooks/useAuth';
import { useAuthStore } from '../store/authStore';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { GraduationCap, Mail, Lock, ShieldCheck, Sparkles } from 'lucide-react';
import { toast } from '../components/ui/Toast';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuthStore();
  const { login, isLoggingIn, googleAuth, isGoogleAuthPending } = useAuth();

  const from = (location.state as any)?.from?.pathname || '/';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (data: any) => {
    login(data);
  };

  const handleGoogleMockLogin = () => {
    toast.info('Simulating secure Google verification flow...');
    googleAuth('google_credential_id_token_mock_sub_uog');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 select-none">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        {/* Gondar Crest */}
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl shadow-xl text-blue-500 mb-5 max-w-max select-none">
          <GraduationCap className="h-8 w-8 text-blue-500" />
        </div>
        <h2 className="text-center text-xl md:text-2xl font-black tracking-tight text-slate-900 uppercase">
          UoGAA Academic Assistant
        </h2>
        <p className="mt-1.5 text-center text-xs text-slate-500 font-semibold uppercase tracking-wide">
          University of Gondar Student Workspace
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 border border-slate-200 shadow-xl rounded-2xl space-y-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Academic email */}
            <Input
              label="Academic Email Address"
              type="email"
              placeholder="username@gondar.edu"
              helperText="Try mock email: test@gondar.edu"
              error={errors.email?.message}
              {...register('email')}
            />

            {/* Password */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700 tracking-wide uppercase font-sans">Password</label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>
              <Input
                type="password"
                placeholder="••••••••"
                helperText="Try mock password: 1234"
                error={errors.password?.message}
                {...register('password')}
              />
            </div>

            {/* Form actions submitting */}
            <div className="pt-2">
              <Button type="submit" variant="primary" isLoading={isLoggingIn} className="w-full py-2.5 rounded-xl text-xs uppercase font-bold tracking-wider">
                Log In to Assistant
              </Button>
            </div>
          </form>

          {/* Divider style */}
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <span className="relative px-3 text-[10px] uppercase font-bold text-slate-400 bg-white">Or verify with</span>
          </div>

          {/* Third party google authentication */}
          <Button
            type="button"
            variant="outline"
            isLoading={isGoogleAuthPending}
            onClick={handleGoogleMockLogin}
            className="w-full bg-white border border-slate-200 py-2.5 text-slate-700 hover:bg-slate-50 text-xs font-bold tracking-wide rounded-xl inline-flex justify-center items-center gap-2"
          >
            <svg className="h-4 w-4 mr-1 shrink-0" viewBox="0 0 24 24">
              <path
                fill="#EA4335"
                d="M12 5.04c1.54 0 2.92.53 4.01 1.57l3-3A11.96 11.96 0 0012 0C7.38 0 3.4 2.68 1.48 6.6l3.52 2.73C5.9 6.46 8.7 5.04 12 5.04z"
              />
              <path
                fill="#4285F4"
                d="M23.52 12.27c0-.82-.07-1.61-.21-2.38H12v4.51h6.47c-.28 1.47-1.11 2.72-2.36 3.56l3.66 2.84c2.14-1.98 3.38-4.89 3.38-8.53z"
              />
              <path
                fill="#FBBC05"
                d="M5 14.67c-.24-.72-.38-1.5-.38-2.3s.14-1.58.38-2.3L1.48 7.34A11.97 11.97 0 000 12c0 1.76.38 3.44 1.48 5.06l3.52-2.39z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.96-1.08 7.95-2.92l-3.66-2.84c-1.1.74-2.5 1.18-4.29 1.18-3.3 0-6.1-1.42-7-3.98l-3.52 2.73C3.4 21.32 7.38 24 12 24z"
              />
            </svg>
            Continue with Gondar Google Link
          </Button>

          {/* Navigation helpers */}
          <div className="text-center pt-2 text-xs text-slate-500 font-sans">
            Don't have an assistant account?{' '}
            <Link to="/signup" className="font-bold text-blue-600 hover:text-blue-700 hover:underline">
              Sign Up Now
            </Link>
          </div>

          <div className="text-center text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
            <Link to="/guest-chat" className="hover:text-slate-800 transition-colors inline-flex items-center gap-1.5">
              <Sparkles className="h-3 w-3 text-blue-500" /> Interface Assistant as Guest Tutor
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
