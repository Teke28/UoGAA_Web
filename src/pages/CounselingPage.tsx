import React, { useState } from 'react';
import { useCounseling } from '../hooks/useCounseling';
import Sidebar from '../components/layout/Sidebar';
import CounselingChat from '../components/counseling/CounselingChat';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { counselingRequestSchema } from '../utils/validators';
import { HeartHandshake, MessageSquare, Plus, Clock, UserPlus, Info } from 'lucide-react';
import { formatDateShort } from '../utils/formatDate';

export const CounselingPage: React.FC = () => {
  const { threads, isLoadingThreads, requestCounseling, isRequesting, sendMessage, isSendingMessage } = useCounseling();
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const selectedThread = threads.find((t) => t.id === selectedThreadId);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(counselingRequestSchema),
    defaultValues: {
      topic: '',
      description: '',
    },
  });

  const handleStartRequest = (data: any) => {
    requestCounseling(data);
    reset();
    setIsFormOpen(false);
  };

  const handleSendFollowUp = (inputText: string) => {
    if (!selectedThreadId) return;
    sendMessage({
      session_id: selectedThreadId,
      message: inputText,
    });
  };

  return (
    <div className="h-screen bg-slate-50 flex flex-col overflow-hidden">

      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />
        <main className="flex-1 overflow-y-auto px-4 md:px-8 py-8 select-none">
          <div className="max-w-6xl w-full mx-auto">
        
        {/* Upper Brand Info */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-slate-200 pb-5 mb-8 gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-black uppercase text-slate-900 tracking-tight flex items-center gap-2">
              <HeartHandshake className="h-6 w-6 text-blue-600 animate-pulse" />
              <span>Guidance & Peer Counseling</span>
            </h2>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mt-0.5">
              Connect with registered Gondar University advisors and peer mentors.
            </p>
          </div>

          <Button
            onClick={() => setIsFormOpen(!isFormOpen)}
            variant="primary"
            className="rounded-xl text-xs uppercase font-bold py-2.5 shadow-sm inline-flex items-center"
          >
            <Plus className="h-4 w-4 mr-1" />
            {isFormOpen ? 'View Tickets' : 'Request Counseling'}
          </Button>
        </div>

        {/* Double Column grid layouts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT PANEL: Tickets lists OR Submit ticket form */}
          <div className="lg:col-span-4 h-full">
            {isFormOpen ? (
              /* Request Ticket form */
              <form
                onSubmit={handleSubmit(handleStartRequest)}
                id="counseling-request-form"
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-5 animate-fade-in"
              >
                <div className="border-b border-slate-100 pb-3 flex items-center gap-2">
                  <HeartHandshake className="h-4.5 w-4.5 text-blue-600" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">New Counseling Request</h3>
                </div>

                <Input
                  label="Ticket Topic / Major Issue"
                  placeholder="e.g. Guidance on choosing CS electives"
                  error={errors.topic?.message}
                  {...register('topic')}
                />

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase text-slate-600">Description of struggle</label>
                  <textarea
                    {...register('description')}
                    rows={4}
                    placeholder="Describe your current study or advisory struggles... (At least 10 letters)"
                    className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-none resize-none"
                  />
                  {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description.message}</p>}
                </div>

                <div className="pt-2 border-t border-slate-100 flex justify-end gap-1.5">
                  <Button type="button" variant="ghost" onClick={() => setIsFormOpen(false)} className="text-xs py-1.5">
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary" isLoading={isRequesting} className="text-xs py-1.5 px-4 font-bold rounded-lg shadow-sm">
                    Submit Request
                  </Button>
                </div>
              </form>
            ) : (
              /* Active threads list */
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-100 pb-2">
                  Your Support Tickets
                </h3>

                {isLoadingThreads ? (
                  <div className="space-y-3 animate-pulse">
                    <div className="bg-slate-100 h-16 rounded-xl" />
                    <div className="bg-slate-100 h-16 rounded-xl" />
                  </div>
                ) : threads.length === 0 ? (
                  <div className="text-center py-8">
                    <HeartHandshake className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                    <p className="text-xs font-bold text-slate-705 uppercase tracking-wide">No Tickets Filed</p>
                    <p className="text-[10px] text-slate-400 mt-1 px-4 leading-relaxed">
                      Click the "Request Counseling" button in the corner to register an advisory slot.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-[400px] overflow-y-auto">
                    {threads.map((t) => {
                      const isActive = selectedThreadId === t.id;
                      return (
                        <div
                          key={t.id}
                          onClick={() => setSelectedThreadId(t.id)}
                          className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                            isActive
                              ? 'bg-blue-50 border-blue-600 text-blue-950 font-semibold shadow-xs'
                              : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <div className="flex justify-between items-start gap-2">
                            <h4 className="text-xs font-bold truncate max-w-[130px]">{t.topic}</h4>
                            <span className="text-[9px] text-slate-400 font-semibold shrink-0">
                              {formatDateShort(t.createdAt)}
                            </span>
                          </div>
                          
                          <p className="text-[10px] text-slate-400 truncate mt-1 leading-relaxed max-w-[180px]">
                            {t.description}
                          </p>

                          <div className="flex items-center justify-between mt-3 text-[10px] select-none">
                            <span className="font-bold flex items-center gap-1">
                              <MessageSquare className="h-3 w-3 shrink-0" />
                              {t.messages?.length || 0} chats
                            </span>

                            {t.status === 'pending' && (
                              <span className="text-[9px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-200 font-bold uppercase tracking-wider">
                                Pending
                              </span>
                            )}
                            {t.status === 'active' && (
                              <span className="text-[9px] px-2 py-0.5 rounded-full bg-green-50 text-green-600 border border-green-200 font-bold uppercase tracking-wider">
                                Active
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* RIGHT PANEL: Chat box details */}
          <div className="lg:col-span-8">
            {selectedThread ? (
              <CounselingChat
                thread={selectedThread}
                onSendMessage={handleSendFollowUp}
                isSending={isSendingMessage}
              />
            ) : (
              <div className="h-[450px] bg-white border border-slate-200 rounded-2xl flex flex-col items-center justify-center p-6 text-center shadow-sm">
                <div className="bg-slate-900 text-blue-500 p-4 rounded-full border border-slate-800 shadow-lg mb-4">
                  <HeartHandshake className="h-8 w-8" />
                </div>
                <h3 className="text-sm font-bold text-slate-800">Support Chat Closed</h3>
                <p className="text-xs text-slate-400 max-w-sm mt-1.5 leading-relaxed font-semibold">
                  Select an active counseling ticket from your list on the left to start tutoring messages with Gondar advisers.
                </p>
                <div className="flex items-center gap-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-[10px] text-slate-500 font-semibold mt-4">
                  <Info className="h-3.5 w-3.5 text-blue-600" /> Complete confidentiality is guaranteed by University guidelines.
                </div>
              </div>
            )}
          </div>

        </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CounselingPage;
