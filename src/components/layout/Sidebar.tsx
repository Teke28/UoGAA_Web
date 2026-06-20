import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useChat } from '../../hooks/useChat';
import { useAuthStore } from '../../store/authStore';
import { Avatar } from '../ui/Avatar';
import { toast } from '../ui/Toast';
import {
  Plus,
  MessageSquare,
  Trash2,
  Edit2,
  Check,
  X,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  HeartHandshake,
  BookOpen,
  LogOut,
  CalendarDays,
  MessageCircleHeart,
} from 'lucide-react';
import { Button } from '../ui/Button';

interface SidebarProps {
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isCollapsed = false, onToggleCollapse }) => {
  const {
    sessions,
    activeSessionId,
    setActiveSessionId,
    createNewSession,
    deleteSession,
    renameSession,
  } = useChat();

  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, clearAuth } = useAuthStore();

  const handleLogout = () => {
    clearAuth();
    navigate('/login');
    toast.info('Logged out.');
  };

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const navItems = [
    {
      name: 'Chat Sessions',
      path: '/',
      icon: MessageSquare,
      isActive: location.pathname === '/' || location.pathname.startsWith('/chat'),
    },
    {
      name: 'Quizzes',
      path: '/quiz',
      icon: ClipboardCheck,
      isActive: location.pathname.startsWith('/quiz'),
    },
    {
      name: 'Counseling',
      path: '/counseling',
      icon: HeartHandshake,
      isActive: location.pathname.startsWith('/counseling'),
    },
    {
      name: 'Notices',
      path: '/notices',
      icon: BookOpen,
      isActive: location.pathname.startsWith('/notices'),
    },
    {
      name: 'Schedule',
      path: '/schedule',
      icon: CalendarDays,
      isActive: location.pathname.startsWith('/schedule'),
    },
    {
      name: 'Feedback',
      path: '/feedback',
      icon: MessageCircleHeart,
      isActive: location.pathname.startsWith('/feedback'),
    },
  ];

  const handleStartNewSession = () => {
    setActiveSessionId(null);
    createNewSession();
    if (location.pathname !== '/' && !location.pathname.startsWith('/chat')) {
      navigate('/');
    }
  };

  const handleStartEdit = (id: string, title: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingId(id);
    setEditTitle(title);
  };

  const handleSaveEdit = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (editTitle.trim()) {
      renameSession({ session_id: id, title: editTitle.trim() });
    }
    setEditingId(null);
  };

  const handleCancelEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingId(null);
  };

  const handleDeleteSession = (id: string, name: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const confirmed = window.confirm(`Are you sure you want to delete the chat "${name}"?`);
    if (confirmed) {
      deleteSession(id);
    }
  };

  return (
    <aside
      id="uog-sidebar"
      className={`h-screen bg-slate-900 border-r border-slate-800 flex flex-col transition-all duration-300 relative select-none shrink-0 ${
        isCollapsed ? 'w-16' : 'w-72'
      }`}
    >
      {/* Brand Header */}
      <div className="p-4 border-b border-slate-800/80 flex items-center gap-3">
        <div className="bg-blue-600/10 p-2 rounded-xl text-blue-500 border border-blue-500/10 flex items-center justify-center shrink-0">
          <GraduationCap className="h-5 w-5 text-blue-500" />
        </div>
        {!isCollapsed && (
          <div className="flex flex-col">
            <h1 className="text-xs font-black text-white uppercase tracking-wider leading-none">UoGAA</h1>
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-0.5 whitespace-nowrap">Academic Assistant</span>
          </div>
        )}
      </div>

      {/* New Session Button */}
      <div className="p-4 border-b border-slate-800 flex flex-col gap-2">
        <Button
          onClick={handleStartNewSession}
          variant="primary"
          className="w-full justify-start text-xs font-bold uppercase tracking-wider py-2.5 rounded-lg border-b border-blue-700/20 shadow-sm bg-blue-600 hover:bg-blue-700 text-white"
        >
          <Plus className="h-4 w-4 mr-2" />
          {!isCollapsed && <span>New Session</span>}
        </Button>
      </div>

      {/* Nav Items */}
      <div className="p-4 border-b border-slate-800 flex flex-col gap-1">
        {!isCollapsed && (
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 px-1">
            Academic Workspace
          </div>
        )}
        <div className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 p-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                  item.isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
                title={item.name}
              >
                <Icon className={`h-4 w-4 shrink-0 ${item.isActive ? 'text-white' : 'text-slate-400'}`} />
                {!isCollapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Sessions List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-2 py-4 space-y-1">
        {!isCollapsed && (
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 px-3">
            Recent Sessions
          </div>
        )}
        {sessions.length === 0 ? (
          !isCollapsed && (
            <div className="text-center py-8 px-4">
              <MessageSquare className="h-8 w-8 text-slate-700 mx-auto mb-2" />
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">No Sessions Yet</p>
              <p className="text-[11px] text-slate-500 mt-1">Start a session below or in the box above to get tutor help.</p>
            </div>
          )
        ) : (
          sessions.map((sess) => {
            const isSelected = activeSessionId === sess.id;
            const isEditing = editingId === sess.id;

            return (
              <div
                key={sess.id}
                onClick={() => {
                  if (!isEditing) {
                    setActiveSessionId(sess.id);
                    if (location.pathname !== '/' && !location.pathname.startsWith('/chat')) {
                      navigate('/');
                    }
                  }
                }}
                className={`group flex items-center justify-between rounded-lg p-2.5 transition-all text-xs font-medium cursor-pointer ${
                  isSelected
                    ? 'bg-slate-800 text-white border-l-4 border-blue-500 font-bold'
                    : 'text-slate-350 hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5 flex-1 min-w-0">
                  {isEditing ? (
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSaveEdit(sess.id, e as any);
                        if (e.key === 'Escape') handleCancelEdit(e as any);
                      }}
                      className="w-full py-0.5 px-1.5 border border-slate-700 bg-slate-850 rounded text-white outline-none text-xs focus:ring-1 focus:ring-blue-500"
                      autoFocus
                    />
                  ) : (
                    !isCollapsed && (
                      <span className="truncate max-w-[140px] text-xs font-semibold">{sess.title}</span>
                    )
                  )}
                </div>

                {!isCollapsed && !isEditing && (
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => handleStartEdit(sess.id, sess.title, e)}
                      className="p-1 hover:bg-slate-700 text-slate-400 hover:text-slate-200 rounded transition-colors"
                      title="Rename Session"
                    >
                      <Edit2 className="h-3 w-3" />
                    </button>
                    <button
                      onClick={(e) => handleDeleteSession(sess.id, sess.title, e)}
                      className="p-1 hover:bg-red-950/60 text-slate-400 hover:text-red-400 rounded transition-colors"
                      title="Delete Session"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                )}

                {isEditing && (
                  <div className="flex items-center gap-1">
                    <button onClick={(e) => handleSaveEdit(sess.id, e)} className="p-1 text-green-450 hover:bg-green-950/30 rounded">
                      <Check className="h-3 w-3" />
                    </button>
                    <button onClick={(e) => handleCancelEdit(e)} className="p-1 text-red-400 hover:bg-red-950/30 rounded">
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Collapse Button */}
      {onToggleCollapse && (
        <button
          onClick={onToggleCollapse}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="absolute right-[-12px] top-7 z-10 w-6 h-6 bg-slate-800 border border-slate-700 rounded-full flex items-center justify-center text-slate-400 shadow-sm shadow-black/20 transition-all duration-200 cursor-pointer hover:bg-blue-600 hover:border-blue-600 hover:text-white hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
        >
          {isCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
        </button>
      )}

      {/* Profile / Auth Footer */}
      <div className="mt-auto p-4 border-t border-slate-800 flex flex-col gap-3">
        {isAuthenticated ? (
          <div className="flex items-center justify-between gap-2">
            <Link to="/profile" className="flex items-center gap-2 overflow-hidden hover:opacity-85 transition-opacity" title="View Profile">
              <Avatar src={user?.avatarUrl} fullName={user?.fullName || 'User'} size="sm" />
              {!isCollapsed && (
                <div className="text-left overflow-hidden">
                  <p className="text-xs font-bold text-slate-200 truncate pr-1">{user?.fullName || 'Gondar Student'}</p>
                  <p className="text-[9px] text-slate-400 truncate pr-1">{user?.email}</p>
                </div>
              )}
            </Link>
            {!isCollapsed && (
              <button
                onClick={handleLogout}
                className="p-1.5 hover:bg-slate-800 text-slate-300 hover:text-red-400 rounded-lg transition-all cursor-pointer"
                title="Log out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {!isCollapsed ? (
              <div className="flex items-center gap-2 justify-between">
                <span className="text-[10px] uppercase font-bold text-slate-500">Guest Mode</span>
                <Link to="/login" className="text-xs font-bold text-blue-400 hover:text-blue-300">Log In</Link>
              </div>
            ) : (
              <Link to="/login" className="mx-auto text-slate-400 hover:text-white" title="Log In">
                <LogOut className="rotate-180 h-4 w-4" />
              </Link>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;