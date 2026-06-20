import React from 'react';
import { SessionDocument } from '../../types/document.types';
import { DocumentCard } from './DocumentCard';
import { AlertCircle, FileText, Sparkles, BookOpen } from 'lucide-react';
import { Button } from '../ui/Button';

interface DocumentListProps {
  documents: SessionDocument[];
  onDeleteDocument: (id: string, name: string) => void;
  isDeleting?: boolean;
  isLoading?: boolean;
  // Let them seed pre-built study notes for quick testing!
  onAddLocalMock?: (name: string, size: number) => void;
}

export const DocumentList: React.FC<DocumentListProps> = ({
  documents,
  onDeleteDocument,
  isDeleting = false,
  isLoading = false,
  onAddLocalMock,
}) => {
  if (isLoading) {
    return (
      <div className="space-y-3 animate-pulse">
        <div className="bg-stone-100 h-14 rounded-xl" />
        <div className="bg-stone-100 h-14 rounded-xl" />
      </div>
    );
  }

  const handleSeedSyllabus = () => {
    if (onAddLocalMock) {
      onAddLocalMock('Gondar_CS401_Syllabus.pdf', 1048576); // 1MB
    }
  };

  const handleSeedNotes = () => {
    if (onAddLocalMock) {
      onAddLocalMock('Database_Systems_RAG_Study_Notes.docx', 2560000); // 2.5MB
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-[11px] font-bold uppercase tracking-wider text-stone-400">Indexed Course Materials</h4>
        <span className="text-[10px] bg-stone-100 text-stone-500 font-bold px-2 py-0.5 rounded-full select-none">
          {documents.length} files
        </span>
      </div>

      {documents.length === 0 ? (
        <div className="text-center py-6 px-4 border border-dashed border-stone-200 bg-stone-50/50 rounded-xl">
          <BookOpen className="h-8 w-8 text-stone-300 mx-auto mb-2" />
          <h5 className="text-xs font-bold text-stone-700">No custom papers loaded</h5>
          <p className="text-[11px] text-stone-400 mt-1 leading-relaxed">
            Upload text materials above to enable real-time RAG context retrieval tutoring.
          </p>

          {onAddLocalMock && (
            <div className="flex flex-col gap-2 mt-4 max-w-[190px] mx-auto select-none">
              <Button
                variant="outline"
                size="sm"
                onClick={handleSeedSyllabus}
                className="py-1 text-[10px] w-full bg-white font-bold inline-flex items-center justify-center gap-1"
              >
                <Sparkles className="h-3 w-3 text-amber-500 animate-pulse" /> Seed CS401 Syllabus
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleSeedNotes}
                className="py-1 text-[10px] w-full bg-white font-bold inline-flex items-center justify-center gap-1"
              >
                <FileText className="h-3 w-3 text-amber-500" /> Seed DB Systems Notes
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
          {documents.map((doc) => (
            <DocumentCard
              key={doc.id}
              document={doc}
              onDelete={onDeleteDocument}
              isDeleting={isDeleting}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default DocumentList;
