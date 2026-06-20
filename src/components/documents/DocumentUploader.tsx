import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { validateFile } from '../../utils/fileHelpers';
import { toast } from '../ui/Toast';

interface DocumentUploaderProps {
  onUpload: (file: File, onProgress: (p: number) => void) => Promise<any>;
  isUploading?: boolean;
}

export const DocumentUploader: React.FC<DocumentUploaderProps> = ({
  onUpload,
  isUploading = false,
}) => {
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) return;
      const file = acceptedFiles[0];

      // Validate on client-side
      const validation = validateFile(file);
      if (!validation.isValid) {
        toast.error(validation.error || 'Invalid file');
        return;
      }

      setUploadProgress(0);
      try {
        await onUpload(file, (percent) => {
          setUploadProgress(percent);
        });
        toast.success(`"${file.name}" uploaded for RAG indexing!`);
      } catch (err: any) {
        // Ignored, handled by hook mutation triggers
      } finally {
        setUploadProgress(null);
      }
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    disabled: isUploading,
    maxFiles: 1,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/msword': ['.doc'],
      'text/plain': ['.txt'],
    },
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
        isDragActive
          ? 'border-amber-500 bg-amber-50/50 scale-[1.02]'
          : 'border-stone-200 hover:border-amber-400 bg-stone-50/50 hover:bg-stone-50'
      } ${isUploading ? 'opacity-70 pointer-events-none' : ''}`}
    >
      <input {...getInputProps()} />

      <div className="flex flex-col items-center gap-3">
        {uploadProgress !== null ? (
          <div className="w-full flex flex-col items-center gap-2">
            <Loader2 className="h-8 w-8 text-amber-600 animate-spin" />
            <p className="text-xs font-semibold text-stone-700">Uploading Academic Ledger...</p>
            <div className="w-full max-w-[200px] bg-stone-200 h-1.5 rounded-full overflow-hidden mt-1.5">
              <div
                className="bg-amber-600 h-full rounded-full transition-all duration-350"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <span className="text-[10px] text-stone-400 font-bold">{uploadProgress}% Complete</span>
          </div>
        ) : (
          <>
            <div className="bg-white p-3 rounded-full shadow-md text-amber-600 border border-stone-100 group-hover:scale-110 transition-transform">
              <Upload className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-stone-700">Drag & drop your file here</p>
              <p className="text-[11px] text-stone-400 mt-0.5">or click to browse your student folders</p>
            </div>
            <div className="flex items-center gap-3 text-[10px] text-stone-400 font-medium">
              <span className="px-2 py-0.5 bg-white border border-stone-200 rounded font-bold">PDF</span>
              <span className="px-2 py-0.5 bg-white border border-stone-200 rounded font-bold">DOCX</span>
              <span className="px-2 py-0.5 bg-white border border-stone-200 rounded font-bold">TXT</span>
              <span className="font-bold text-amber-700 text-[10px]">Max 20MB</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DocumentUploader;
