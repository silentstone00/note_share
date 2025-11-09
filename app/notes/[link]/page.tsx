'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import NoteList from '@/components/NoteList';
import NoteEditor from '@/components/NoteEditor';
import { 
  getNotes, 
  createNote, 
  updateNote, 
  deleteNote, 
  subscribeToNotes, 
  updateUserAccess,
  Note 
} from '@/lib/firestore';
import { validateLink } from '@/lib/utils';

export default function NotesPage() {
  const params = useParams();
  const router = useRouter();
  const link = params?.link as string;
  
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!link || !validateLink(link)) {
      router.push('/');
      return;
    }

    // Update user access time
    updateUserAccess(link);

    // Subscribe to notes changes
    const unsubscribe = subscribeToNotes(link, (updatedNotes) => {
      setNotes(updatedNotes);
      setLoading(false);
      
      // If no note is selected, select the first one
      if (!selectedNoteId && updatedNotes.length > 0) {
        setSelectedNoteId(updatedNotes[0].id);
        setSelectedNote(updatedNotes[0]);
      } else if (selectedNoteId) {
        // Update selected note if it exists
        const currentNote = updatedNotes.find(n => n.id === selectedNoteId);
        if (currentNote) {
          setSelectedNote(currentNote);
        } else if (updatedNotes.length > 0) {
          // If selected note was deleted, select first note
          setSelectedNoteId(updatedNotes[0].id);
          setSelectedNote(updatedNotes[0]);
        } else {
          setSelectedNoteId(null);
          setSelectedNote(null);
        }
      }
    });

    return () => unsubscribe();
  }, [link, router, selectedNoteId]);

  const handleCreateNote = async () => {
    if (!link) return;
    const noteId = await createNote(link);
    if (noteId) {
      setSelectedNoteId(noteId);
      // Note will be updated via subscription
    }
  };

  const handleSelectNote = (noteId: string) => {
    const note = notes.find(n => n.id === noteId);
    if (note) {
      setSelectedNoteId(noteId);
      setSelectedNote(note);
    }
  };

  const handleUpdateNote = async (noteId: string, title: string, content: string) => {
    await updateNote(noteId, { title, content });
    // Note will be updated via subscription
  };

  const handleDeleteNote = async (noteId: string) => {
    await deleteNote(noteId);
    // If deleted note was selected, clear selection
    if (selectedNoteId === noteId) {
      setSelectedNoteId(null);
      setSelectedNote(null);
    }
  };

  const handleTitleChange = (title: string) => {
    // Update local state immediately for responsive UI
    if (selectedNote) {
      setSelectedNote({ ...selectedNote, title });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-3 border-gray-700 border-t-cyan-500 mb-4"></div>
          <p className="text-gray-400 font-medium">Loading your notes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gray-950 overflow-hidden">
      {/* Header */}
      <header className="bg-gray-900/50 backdrop-blur-xl border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Sidebar Toggle - Desktop */}
          {!isMobile && (
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-gray-800 rounded-lg transition-all"
              aria-label={isSidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
            >
              <svg 
                className={`w-5 h-5 text-gray-400 transition-transform ${isSidebarOpen ? '' : 'rotate-180'}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              </svg>
            </button>
          )}
          
          {/* Mobile Menu Button */}
          {isMobile && (
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 hover:bg-gray-800 rounded-lg transition-all"
              aria-label="Open menu"
            >
              <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          )}
          
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">Notes</h1>
              <p className="text-xs text-gray-500 hidden sm:block">{notes.length} {notes.length === 1 ? 'note' : 'notes'}</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400 hidden lg:inline px-3 py-1.5 bg-gray-800/50 rounded-lg font-mono border border-gray-700">
            {link}
          </span>
          <button
            onClick={() => router.push('/')}
            className="px-4 py-2 text-sm font-medium text-gray-300 hover:bg-gray-800 rounded-lg transition-all"
          >
            Home
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Note List Sidebar */}
        <NoteList
          notes={notes}
          selectedNoteId={selectedNoteId}
          onSelectNote={handleSelectNote}
          onDeleteNote={handleDeleteNote}
          onCreateNote={handleCreateNote}
          isMobile={isMobile}
          isOpen={isMobile ? isMobileMenuOpen : isSidebarOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />

        {/* Note Editor */}
        <div className="flex-1 relative">
          <NoteEditor
            note={selectedNote}
            onUpdate={handleUpdateNote}
            onTitleChange={handleTitleChange}
          />
        </div>
      </div>
    </div>
  );
}

