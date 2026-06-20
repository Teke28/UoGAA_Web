export interface SessionDocument {
  id: string;
  name: string;
  size: number;
  uploadedAt: string;
  status: 'processing' | 'indexed' | 'failed';
  session_id: string;
}
