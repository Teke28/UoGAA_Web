import React from 'react';
import { Sparkles } from 'lucide-react';

export const TypingIndicator: React.FC = () => {
  return (
    <div className="flex gap-4 p-4 rounded-xl bg-white border border-stone-100 shadow-sm items-center">
      <div className="flex-shrink-0">
        <div className="h-8 w-8 rounded-full bg-stone-900 flex items-center justify-center border border-stone-700">
          <Sparkles className="h-3.5 w-3.5 text-amber-500 animate-pulse" />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">
          UoGAA is researching
        </span>
        <div className="flex gap-1">
          <span className="h-1.5 w-1.5 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="h-1.5 w-1.5 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="h-1.5 w-1.5 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;