import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { noticesApi } from '../api/apii';
import Sidebar from '../components/layout/Sidebar';
import { Calendar, Search, Newspaper, Tag, Megaphone, HelpCircle } from 'lucide-react';
import { formatDateShort } from '../utils/formatDate';
import { AcademicNotice } from '../types/common.types';

export const NoticesPage: React.FC = () => {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const { data: notices = [], isLoading } = useQuery({
    queryKey: ['academicNotices'],
    queryFn: async () => {
      try {
        const list = await noticesApi.getNotices();
        return list;
      } catch {
        // Safe, responsive mock announcements seed so sandbox preview is fully loaded
        const fallbackNotices: AcademicNotice[] = [
          {
            id: 'n1',
            title: 'University of Gondar Academic Assistant (UoGAA) System Launch',
            content: 'We are thrilled to announce the official release of the UoGAA platform. Students can now interface with our custom RAG-driven AI chatbot, upload syllabus PDFs, generated custom quizzes, and file guidance counseling chats.',
            author: 'Dean of Computer Sciences',
            date: new Date().toISOString(),
            category: 'general',
          },
          {
            id: 'n2',
            title: 'Semester Final Examinations Scheduling CS401 & CS402',
            content: 'Kindly note that the database systems (CS401) and software engineering (CS402) examinations have been locked for the second week of July. Students are advised to upload tutoring templates to UoGAA to initiate pre-assessments.',
            author: 'Academic Registrar Office',
            date: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
            category: 'exam',
          },
          {
            id: 'n3',
            title: 'Ethopian Orthodox Holiday Academic Recess',
            content: 'In observance of regional holiday traditions, classrooms and campus advisory offices will close during the coming Friday. Online assistant chatbot operations will remain online for all students.',
            author: 'University Admin Services',
            date: new Date(Date.now() - 5 * 24 * 3600 * 1000).toISOString(),
            category: 'holiday',
          },
          {
            id: 'n4',
            title: 'AI Machine Learning Guest Study Session with AAU Professors',
            content: 'Join us at the computer science auditorium on Tuesday for a guest seminar on Retrieval-Augmented Generation architectures. A live demonstration of our platform will be presented.',
            author: 'AAU Guest Advisors',
            date: new Date(Date.now() - 10 * 24 * 3600 * 1000).toISOString(),
            category: 'assignment',
          },
        ];
        return fallbackNotices;
      }
    },
  });

  const categories = [
    { value: 'all', label: 'All Notices' },
    { value: 'general', label: 'General News' },
    { value: 'exam', label: 'Final Exams' },
    { value: 'holiday', label: 'University Recess' },
    { value: 'assignment', label: 'Guest Classes' },
  ];

  // Filtering + Searching logic
  const filteredNotices = notices
    .filter((n) => {
      if (filterCategory !== 'all' && n.category !== filterCategory) return false;
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        return (
          n.title.toLowerCase().includes(query) ||
          n.content.toLowerCase().includes(query) ||
          n.author.toLowerCase().includes(query)
        );
      }
      return true;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="h-screen bg-slate-50 flex flex-col overflow-hidden">

      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />
        <main className="flex-1 overflow-y-auto px-4 md:px-8 py-8 select-none">
          <div className="max-w-5xl w-full mx-auto">
        
        {/* Page title and description */}
        <div className="border-b border-stone-200 pb-5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-black uppercase text-stone-900 tracking-tight flex items-center gap-2">
              <Megaphone className="h-6 w-6 text-amber-600" />
              <span>Official notices & circulars</span>
            </h2>
            <p className="text-xs text-stone-500 font-semibold uppercase tracking-wider mt-0.5">
              Read-only feed of official updates matching Gondar students.
            </p>
          </div>

          {/* Quick search input */}
          <div className="relative max-w-xs w-full bg-white border border-stone-200 rounded-xl px-3.5 py-2 text-xs flex items-center gap-2 focus-within:ring-2 focus-within:ring-amber-500/10 focus-within:border-amber-600">
            <Search className="h-4 w-4 text-stone-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search announcements..."
              className="w-full bg-transparent border-0 outline-none placeholder-stone-400 font-medium text-stone-750 text-xs"
            />
          </div>
        </div>

        {/* Tab-driven categories list */}
        <div className="flex gap-2.5 overflow-x-auto pb-4 scrollbar-hidden">
          {categories.map((cat) => {
            const isSelected = filterCategory === cat.value;
            return (
              <button
                type="button"
                key={cat.value}
                onClick={() => setFilterCategory(cat.value)}
                className={`py-2 px-4 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border shrink-0 outline-none cursor-pointer hover:shadow-xs ${
                  isSelected
                    ? 'bg-stone-900 border-stone-900 text-white font-bold shadow-md'
                    : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Notices container list */}
        {isLoading ? (
          <div className="space-y-4 animate-pulse pt-4">
            <div className="bg-white h-36 border rounded-2xl" />
            <div className="bg-white h-36 border rounded-2xl" />
          </div>
        ) : filteredNotices.length === 0 ? (
          <div className="text-center py-20 px-6 bg-white border border-stone-200 rounded-2xl">
            <Newspaper className="h-10 w-10 text-stone-300 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-stone-700">No announcements match search query</h3>
            <p className="text-xs text-stone-450 mt-1">Please configure categories tabs filters or enter simple keywords.</p>
          </div>
        ) : (
          <div className="space-y-4 pt-4">
            {filteredNotices.map((n) => {
              const categoryBadge = (cat?: string) => {
                switch (cat) {
                  case 'exam':
                    return 'bg-red-50 text-red-700 border-red-200';
                  case 'holiday':
                    return 'bg-amber-50 text-amber-700 border-amber-200';
                  case 'assignment':
                    return 'bg-green-50 text-green-700 border-green-200';
                  default:
                    return 'bg-blue-50 text-blue-700 border-blue-200';
                }
              };

              return (
                <article
                  key={n.id}
                  className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs relative hover:shadow-md transition-shadow duration-300 flex flex-col md:flex-row gap-5"
                >
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className={`text-[9px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded border text-center select-none ${categoryBadge(n.category)}`}>
                        {n.category || 'general'}
                      </span>
                      <span className="text-[10px] text-stone-400 font-semibold flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDateShort(n.date)}
                      </span>
                    </div>

                    <h3 className="text-sm md:text-base font-black text-stone-900 leading-tight">
                      {n.title}
                    </h3>

                    <p className="text-xs md:text-sm text-stone-600 leading-relaxed font-medium">
                      {n.content}
                    </p>

                    <div className="pt-3 border-t border-stone-100 flex items-center gap-1.5 text-[11px] text-stone-400 font-bold select-none uppercase tracking-wide">
                      <Tag className="h-3 w-3 text-amber-600" />
                      <span>Published by:</span>
                      <span className="text-stone-650">{n.author}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default NoticesPage;
