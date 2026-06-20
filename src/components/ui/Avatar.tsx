import React from 'react';

interface AvatarProps {
  src?: string;
  fullName?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({ src, fullName = 'User', size = 'md', className = '' }) => {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .slice(0, 2)
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  const sizeClasses = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-14 w-14 text-lg',
    xl: 'h-20 w-20 text-2xl',
  };

  return (
    <div className={`relative flex-shrink-0 inline-flex items-center justify-center rounded-full overflow-hidden font-bold select-none border border-stone-100 ${sizeClasses[size]} ${className}`}>
      {src ? (
        <img
          src={src}
          alt={fullName}
          className="h-full w-full object-cover"
          referrerPolicy="no-referrer"
          onError={(e) => {
            // Remove src if image fails to load to fall back to initials
            (e.currentTarget as HTMLImageElement).style.display = 'none';
          }}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-amber-100 text-amber-800 font-semibold uppercase">
          {getInitials(fullName)}
        </div>
      )}
    </div>
  );
};

export default Avatar;
