import React from 'react';
import { SessionDocument } from '../../types/document.types';
import { FileText, Trash2, CheckCircle2, Clock, XCircle, AlertTriangle } from 'lucide-react';
import { formatFileSize } from '../../utils/fileHelpers';
import { formatDateShort } from '../../utils/formatDate';

interface DocumentCardProps {
  document: SessionDocument;
  onDelete: (id: string, name: string) => void;
  isDeleting?: boolean;
}

export const DocumentCard: React.FC<DocumentCardProps> = ({
  document,
  onDelete,
  isDeleting = false,
}) => {
  const getStatusBadge = (status: SessionDocument['status']) => {
    switch (status) {
      case 'indexed':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] bg-green-50 text-green-700 font-bold px-1.5 py-0.5 rounded border border-green-200">
            <CheckCircle2 className="h-3 w-3" /> Indexed
          </span>
        );
      case 'processing':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] bg-blue-50 text-blue-700 font-bold px-1.5 py-0.5 rounded border border-blue-200 animate-pulse">
            <Clock className="h-3 w-3 animate-spin" /> Indexing
          </span>
        );
      case 'failed':
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[10px] bg-red-50 text-red-700 font-bold px-1.5 py-0.5 rounded border border-red-200">
            <XCircle className="h-3 w-3" /> Failed
          </span>
        );
    }
  };

  return (
    <div className="flex items-center justify-between p-3.5 bg-white border border-stone-200 rounded-xl hover:shadow-xs transition-shadow">
      <div className="flex items-center gap-3 min-w-0">
        <div className="bg-stone-50 p-2 text-stone-500 rounded-lg border border-stone-100 flex-shrink-0">
          <FileText className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-stone-800 truncate" title={document.name}>
            {document.name}
          </p>
          <div className="flex items-center gap-2 mt-0.5 text-[10px] text-stone-400 font-semibold select-none">
            <span>{formatFileSize(document.size)}</span>
            <span>•</span>
            <span>{formatDateShort(document.uploadedAt)}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 pl-3 select-none">
        {getStatusBadge(document.status)}

        <button
          onClick={() => onDelete(document.id, document.name)}
          disabled={isDeleting}
          className="p-1.5 hover:bg-red-50 text-stone-400 hover:text-red-700 rounded-lg transition-colors cursor-pointer"
          title="Delete document"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
};

export default DocumentCard;
