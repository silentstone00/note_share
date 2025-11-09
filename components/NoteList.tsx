'use client';

import { Note } from '@/lib/firestore';
import { format } from 'date-fns';

interface NoteListProps {
  notes: Note[];
  selectedNoteId: string | null;
  onSelectNote: (noteId: string) => void;
  onDeleteNote: (noteId: string) => void;
  onCreateNote: () => void;
  isMobile?: boolean;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function NoteList({
  notes,
  selectedNoteId,
  onSelectNote,
  onDeleteNote,
  onCreateNote,
  isMobile = false,
  isOpen = true,
  onClose,
}: NoteListProps) {
  const formatDate = (timestamp: any) => {
    if (!timestamp) return '';
    try {
      const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
      const now = new Date();
      const diffTime = Math.abs(now.getTime() - date.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) return 'Today';
      if (diffDays === 2) return 'Yesterday';
      if (diffDays < 7) return `${diffDays - 1} days ago`;
      return format(date, 'MMM d, yyyy');
    } catch {
      return '';
    }
  };

  const getNotePreview = (content: string) => {
    const text = content.replace(/<[^>]*>/g, '').trim();
    return text.length > 60 ? text.substring(0, 60) + '...' : text || 'No content';
  };

  // Don't render floating button for mobile - use header menu instead
  if (!isOpen && !isMobile) {
    return null;
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-sm z-40 animate-in fade-in duration-300"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div
        className={`
          ${isMobile 
            ? `fixed left-0 top-0 bottom-0 z-50 w-80 bg-gray-900 shadow-2xl transform transition-transform duration-300 ease-out ${
                isOpen ? 'translate-x-0' : '-translate-x-full'
              }`
            : `w-80 bg-gray-900/50 backdrop-blur-xl border-r border-gray-800 transform transition-transform duration-300 ease-out ${
                isOpen ? 'translate-x-0' : '-translate-x-full'
              }`
          }
          flex flex-col h-full
        `}
      >
        {/* Header */}
        <div className="p-5 border-b border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">All Notes</h2>
            {isMobile && onClose && (
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-800 rounded-lg transition-all"
                aria-label="Close notes list"
              >
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          
          {/* Create Button */}
          <button
            onClick={onCreateNote}
            className="w-full px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-lg transition-all font-medium shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Note
          </button>
        </div>

        {/* Notes List */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          {notes.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center">
              <div className="w-16 h-16 rounded-xl bg-gray-800 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">No notes yet</h3>
              <p className="text-sm text-gray-400 mb-6 max-w-xs">Create your first note to get started</p>
              <button
                onClick={onCreateNote}
                className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-medium rounded-lg transition-all"
              >
                Create Note
              </button>
            </div>
          ) : (
            <div className="p-3">
              {notes.map((note) => (
                <div
                  key={note.id}
                  onClick={() => {
                    onSelectNote(note.id);
                    if (isMobile && onClose) {
                      setTimeout(() => onClose(), 150);
                    }
                  }}
                  className={`
                    group relative p-3 mb-2 rounded-lg cursor-pointer transition-all
                    ${
                      selectedNoteId === note.id
                        ? 'bg-gray-800 border border-cyan-500/50'
                        : 'bg-gray-800/30 hover:bg-gray-800/50 border border-transparent'
                    }
                  `}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-sm leading-tight line-clamp-2 flex-1 text-white">
                      {note.title || 'Untitled Note'}
                    </h3>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm('Are you sure you want to delete this note?')) {
                          onDeleteNote(note.id);
                        }
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                      aria-label="Delete note"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                  <p className="text-xs mb-2 line-clamp-2 text-gray-400">
                    {getNotePreview(note.content)}
                  </p>
                  <span className="text-xs text-gray-500">
                    {formatDate(note.updatedAt)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

