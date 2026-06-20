import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { documentsApi } from '../api/apii';
import { toast } from '../components/ui/Toast';
import { SessionDocument } from '../types/document.types';

export function useDocuments(sessionId: string | null) {
  const queryClient = useQueryClient();

  const documentsQueryName = (sid: string) => ['sessionDocuments', sid];

  // Fetch indexed documents for the session
  const docsQuery = useQuery({
    queryKey: documentsQueryName(sessionId || ''),
    queryFn: async (): Promise<SessionDocument[]> => {
      if (!sessionId) return [];
      try {
        const data = await documentsApi.getSessionDocuments(sessionId);
        // Sync cache
        localStorage.setItem(`uog_documents_${sessionId}`, JSON.stringify(data));
        return data;
      } catch {
        // Fallback to cache to make UI resilient
        const cached = localStorage.getItem(`uog_documents_${sessionId}`);
        return cached ? JSON.parse(cached) : [];
      }
    },
    enabled: !!sessionId,
  });

  // Upload Document mutation
  const uploadDocMutation = useMutation({
    mutationFn: async (payload: { file: File; onProgress?: (p: number) => void }): Promise<SessionDocument> => {
      if (!sessionId) throw new Error('No active session selected');
      const doc = await documentsApi.uploadDocument(sessionId, payload.file, payload.onProgress);
      return doc;
    },
    onSuccess: (newDoc) => {
      if (sessionId) {
        const qKey = documentsQueryName(sessionId);
        const previousDocs = queryClient.getQueryData<SessionDocument[]>(qKey) || [];
        const updated = [...previousDocs, newDoc];
        queryClient.setQueryData(qKey, updated);
        localStorage.setItem(`uog_documents_${sessionId}`, JSON.stringify(updated));
      }
      queryClient.invalidateQueries({ queryKey: documentsQueryName(sessionId || '') });
      toast.success('Document uploaded and queued for indexing!');
    },
    onError: (error: any) => {
      toast.error(
        'Upload failed: ' +
          (error?.response?.data?.detail?.[0]?.msg || error?.response?.data?.detail || error?.message || 'Server error')
      );
    },
  });

  // Delete Document mutation
  const deleteDocMutation = useMutation({
    mutationFn: (documentId: string) => documentsApi.deleteDocument(documentId),
    onSuccess: (_, deletedId) => {
      if (sessionId) {
        const qKey = documentsQueryName(sessionId);
        const previousDocs = queryClient.getQueryData<SessionDocument[]>(qKey) || [];
        const updated = previousDocs.filter((d) => d.id !== deletedId);
        queryClient.setQueryData(qKey, updated);
        localStorage.setItem(`uog_documents_${sessionId}`, JSON.stringify(updated));
      }
      queryClient.invalidateQueries({ queryKey: documentsQueryName(sessionId || '') });
      toast.success('Document deleted successfully.');
    },
    onError: (error: any) => {
      toast.error('Failed to delete document: ' + (error?.message || 'Server error'));
    },
  });

  // Quick helper to seed custom local mock document for sandbox testing
  const addLocalMockDocument = (name: string, size: number) => {
    if (!sessionId) return;
    const mockDoc: SessionDocument = {
      id: `doc_${Date.now()}`,
      name,
      size,
      status: 'indexed',
      uploadedAt: new Date().toISOString(),
      session_id: sessionId,
    };

    const qKey = documentsQueryName(sessionId);
    const existing = queryClient.getQueryData<SessionDocument[]>(qKey) || [];
    const updated = [...existing, mockDoc];
    queryClient.setQueryData(qKey, updated);
    localStorage.setItem(`uog_documents_${sessionId}`, JSON.stringify(updated));
    queryClient.invalidateQueries({ queryKey: documentsQueryName(sessionId) });
    toast.success(`${name} added!`);
  };

  return {
    documents: docsQuery.data || [],
    isLoadingDocs: docsQuery.isLoading,
    isRefetchingDocs: docsQuery.isRefetching,
    refetchDocs: docsQuery.refetch,
    uploadDocument: uploadDocMutation.mutateAsync,
    isUploadingDoc: uploadDocMutation.isPending,
    deleteDocument: deleteDocMutation.mutate,
    isDeletingDoc: deleteDocMutation.isPending,
    addLocalMockDocument,
  };
}
