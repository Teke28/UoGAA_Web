import React, { useState, useRef, useEffect, useCallback, DragEvent } from 'react';

interface AttachedFile {
  file: File;
  preview?: string;
}

interface ChatInputProps {
  onSendMessage: (content: string, files?: File[]) => void;
  disabled?: boolean;
  placeholder?: string;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  disabled = false,
  placeholder = 'Ask UoGAA anything about your uploaded documents...',
}) => {
  const [content, setContent] = useState('');
  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = `${Math.min(ta.scrollHeight, 160)}px`;
  }, [content]);

  const canSend = (content.trim() || attachedFiles.length > 0) && !disabled;

  const handleSend = useCallback(() => {
    if (!canSend) return;
    onSendMessage(content.trim(), attachedFiles.map((f) => f.file));
    setContent('');
    setAttachedFiles([]);
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  }, [canSend, content, attachedFiles, onSendMessage]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const processFiles = (files: FileList | File[]) => {
    const allowed = ['image/', 'application/pdf', 'text/', 'application/msword',
      'application/vnd.openxmlformats-officedocument'];
    const valid = Array.from(files).filter((f) =>
      allowed.some((t) => f.type.startsWith(t))
    );
    valid.forEach((file) => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) =>
          setAttachedFiles((prev) => [...prev, { file, preview: e.target?.result as string }]);
        reader.readAsDataURL(file);
      } else {
        setAttachedFiles((prev) => [...prev, { file }]);
      }
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) processFiles(e.target.files);
    e.target.value = '';
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = () => setIsDragging(false);
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) processFiles(e.dataTransfer.files);
  };

  const removeFile = (index: number) =>
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index));

  return (
    <div className="w-full flex justify-center px-4 pb-4 pt-2">
      <div
        className="w-full relative"
        style={{ maxWidth: '780px' }}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {/* Drag overlay */}
        {isDragging && (
          <div className="absolute inset-0 z-50 flex items-center justify-center rounded-3xl border-2 border-dashed border-amber-500 bg-amber-50/90 pointer-events-none">
            <p className="text-sm font-bold text-amber-700">Drop files here</p>
          </div>
        )}

        {/* Attached file chips */}
        {attachedFiles.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2 px-1">
            {attachedFiles.map((af, i) => (
              <div
                key={i}
                className="flex items-center gap-2 bg-stone-100 border border-stone-200 rounded-xl px-3 py-1.5 text-xs text-stone-700"
              >
                {af.preview ? (
                  <img src={af.preview} alt={af.file.name} className="h-6 w-6 rounded object-cover" />
                ) : (
                  <svg className="h-4 w-4 text-amber-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414A1 1 0 0121 9.414V19a2 2 0 01-2 2z" />
                  </svg>
                )}
                <span className="max-w-[120px] truncate">{af.file.name}</span>
                <button
                  onClick={() => removeFile(i)}
                  aria-label={`Remove ${af.file.name}`}
                  className="ml-1 text-stone-400 hover:text-red-500 transition-colors"
                >✕</button>
              </div>
            ))}
          </div>
        )}

        {/* Composer pill */}
        <div className={`
          flex items-end gap-2 bg-white border transition-all duration-200 rounded-3xl px-3 py-2.5 shadow-md
          ${isDragging
            ? 'border-amber-500 ring-2 ring-amber-500/20'
            : 'border-stone-200 focus-within:border-amber-500 focus-within:ring-2 focus-within:ring-amber-500/15'
          }
        `}>
          {/* Attach */}
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*,.pdf,.doc,.docx,.txt"
            className="hidden"
            onChange={handleFileChange}
            aria-label="Attach files"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={disabled}
            aria-label="Attach file"
            className="shrink-0 p-1.5 rounded-full text-stone-400 hover:text-amber-600 hover:bg-amber-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
            </svg>
          </button>

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            rows={1}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={disabled ? 'Please wait...' : placeholder}
            disabled={disabled}
            aria-label="Message input"
            className="flex-1 bg-transparent border-0 outline-none resize-none text-sm text-stone-800 placeholder-stone-400 py-1.5 min-h-[36px] max-h-[160px] leading-relaxed"
          />

          {/* Mic + Send */}
          <div className="flex items-end gap-1 shrink-0">
            <button
              type="button"
              onClick={() => {}}
              disabled={disabled}
              aria-label="Voice input"
              className={`
                p-1.5 rounded-full transition-all duration-150
                disabled:opacity-40 disabled:cursor-not-allowed
                ${isRecording
                  ? 'text-red-500 bg-red-50 animate-pulse'
                  : 'text-stone-400 hover:text-amber-600 hover:bg-amber-50'
                }
              `}
            >
              <svg className="h-5 w-5" fill={isRecording ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
              </svg>
            </button>

            <button
              type="button"
              onClick={handleSend}
              disabled={!canSend}
              aria-label="Send message"
              className={`
                p-2 rounded-full transition-all duration-150
                ${canSend
                  ? 'bg-amber-500 hover:bg-amber-600 active:scale-95 text-white shadow-sm'
                  : 'bg-stone-100 text-stone-300 cursor-not-allowed'
                }
              `}
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;