import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { resetPasswordSchema } from '../utils/validators';
import { useAuth } from '../hooks/useAuth';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { GraduationCap, ArrowLeft } from 'lucide-react';

export const ResetPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { resetPassword, isResetPending } = useAuth();

  const prefilledEmail = (location.state as any)?.email || '';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email: prefilledEmail,
      code: '',
      password: '',
    },
  });

  const onSubmit = async (data: any) => {
    try {
      await resetPassword(data);
      navigate('/login');
    } catch {
       navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 select-none">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <div className="bg-stone-900 border border-stone-800 p-3 rounded-2xl shadow-xl text-amber-500 mb-5">
          <GraduationCap className="h-8 w-8" />
        </div>
        <h2 className="text-center text-xl md:text-2xl font-black tracking-tight text-stone-900 uppercase">
          Set New Password
        </h2>
        <p className="mt-1 text-center text-xs text-stone-500 font-semibold uppercase tracking-wider">
          University of Gondar Student Workspace
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 border border-stone-200 shadow-xl rounded-2xl space-y-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            
            {/* User Email */}
            <Input
              label="Academic Email"
              type="email"
              placeholder="username@gondar.edu"
              error={errors.email?.message as string}
              {...register('email')}
            />

            {/* OTP code */}
            <Input
              label="Reset Security OTP"
              placeholder="e.g. 5678"
              error={errors.code?.message as string}
              {...register('code')}
            />

            {/* New Password */}
            <Input
              label="New Account Password"
              type="password"
              placeholder="••••••••"
              error={errors.password?.message as string}
              {...register('password')}
            />

            <div className="pt-4">
              <Button
                type="submit"
                variant="primary"
                isLoading={isResetPending}
                className="w-full py-2.5 rounded-xl text-xs uppercase font-bold tracking-wider"
              >
                Reset Account Password
              </Button>
            </div>
          </form>

          <div className="text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-stone-400 hover:text-stone-800 tracking-wider active:scale-95 transition-transform"
            >
              <ArrowLeft className="h-4 w-4" /> Go Back to Log In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
