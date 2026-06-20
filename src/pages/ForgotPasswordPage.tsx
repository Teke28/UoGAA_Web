import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { forgotPasswordSchema } from '../utils/validators';
import { useAuth } from '../hooks/useAuth';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { GraduationCap, ArrowLeft } from 'lucide-react';

export const ForgotPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const { forgotPassword, isForgotPending } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = async (data: any) => {
    try {
      await forgotPassword(data);
      // Redirect to Reset page, passing email state
      navigate('/reset-password', { state: { email: data.email } });
    } catch {
       navigate('/reset-password', { state: { email: data.email } });
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 select-none">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <div className="bg-stone-900 border border-stone-800 p-3 rounded-2xl shadow-xl text-amber-500 mb-5">
          <GraduationCap className="h-8 w-8" />
        </div>
        <h2 className="text-center text-xl md:text-2xl font-black tracking-tight text-stone-900 uppercase">
          Retrieve password
        </h2>
        <p className="mt-1 text-center text-xs text-stone-500 font-semibold uppercase tracking-wider">
          University of Gondar Student Workspace
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 border border-stone-200 shadow-xl rounded-2xl space-y-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Input
              label="Your Academic Email"
              type="email"
              placeholder="username@gondar.edu"
              error={errors.email?.message}
              {...register('email')}
            />

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                isLoading={isForgotPending}
                className="w-full py-2.5 rounded-xl text-xs uppercase font-bold tracking-wider"
              >
                Send Password Reset Code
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

export default ForgotPasswordPage;
