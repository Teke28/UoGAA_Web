import React, { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profileSchema } from '../utils/validators';
import { useAuth } from '../hooks/useAuth';
import Sidebar from '../components/layout/Sidebar';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Avatar } from '../components/ui/Avatar';
import { User, ShieldAlert, UploadCloud, GraduationCap, Calendar, Mail } from 'lucide-react';
import { formatDateShort } from '../utils/formatDate';

export const ProfilePage: React.FC = () => {
  const { user, updateProfile, isUpdatingProfile, uploadAvatar, isUploadingAvatar } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: user?.fullName || '',
      password: '',
    },
  });

  const onSubmit = (data: any) => {
    const payload: any = { fullName: data.fullName };
    if (data.password && data.password.trim().length >= 6) {
      payload.password = data.password;
    }
    updateProfile(payload);
    reset({ fullName: data.fullName, password: '' });
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await uploadAvatar(file);
    }
  };

  return (
    <div className="h-screen bg-slate-50 flex flex-col overflow-hidden">

      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />
        <main className="flex-1 overflow-y-auto px-4 md:px-8 py-10 select-none">
          <div className="max-w-3xl w-full mx-auto">
        
        {/* Profile Header card banner */}
        <div className="bg-stone-900 text-white rounded-2xl p-6 md:p-8 shadow-md relative overflow-hidden flex flex-col md:flex-row items-center gap-6">
          <div className="absolute right-0 top-0 w-32 h-32 bg-amber-500/10 rounded-full blur-xl" />

          {/* Change Avatar Image Click box */}
          <div className="relative group cursor-pointer" onClick={handleAvatarClick}>
            <Avatar src={user?.avatarUrl} fullName={user?.fullName || 'Student'} size="xl" />
            <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <UploadCloud className="h-6 w-6 text-white" />
            </div>
            
            {/* Native file intake input hook */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
          </div>

          <div className="text-center md:text-left space-y-1">
            <h2 className="text-lg md:text-xl font-black uppercase text-amber-500">Academic Student Profile</h2>
            <p className="text-sm font-semibold text-stone-200">{user?.fullName || 'Full Name Undocumented'}</p>
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 text-xs text-stone-400 mt-1">
              <span className="flex items-center gap-1"><Mail className="h-3.5 w-3.5" /> {user?.email}</span>
              <span>•</span>
              <span className="flex items-center gap-1 uppercase font-bold text-amber-400/80"><GraduationCap className="h-4 w-4" /> Student Member</span>
            </div>
          </div>
        </div>

        {/* Profile parameters controls */}
        <div className="mt-8 bg-white border border-stone-200 rounded-2xl p-6 md:p-8 shadow-sm">
          <h3 className="text-sm font-bold uppercase tracking-wide text-stone-700 border-b border-stone-100 pb-3 mb-6">
            Modify Private Credentials
          </h3>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            {/* Name Input */}
            <Input
              label="Student Real Name"
              placeholder="e.g. Abebe Bikila"
              error={errors.fullName?.message}
              {...register('fullName')}
            />

            {/* Custom password modification */}
            <Input
              label="Configure New Password"
              type="password"
              placeholder="Leave blank to maintain current security standards"
              error={errors.password?.message}
              {...register('password')}
            />

            {/* Submitting buttons */}
            <div className="pt-4 border-t border-stone-100 flex justify-end gap-2">
              <Button
                type="submit"
                variant="primary"
                isLoading={isUpdatingProfile}
                className="px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider"
              >
                Update Profile Cards
              </Button>
            </div>
          </form>
        </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProfilePage;
