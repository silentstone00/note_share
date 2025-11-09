'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import RichTextEditor from './RichTextEditor';
import { Note } from '@/lib/firestore';

interface NoteEditorProps {
  note: Note | null;
  onUpdate: (noteId: string, title: string, content: string) => void;
  onTitleChange: (title: string) => void;
}

export default function NoteEditor({ note, onUpdate, onTitleChange }: NoteEditorProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const titleRef = useRef(title);
  const contentRef = useRef(content);

  // Keep refs in sync with state
  useEffect(() => {
    titleRef.current = title;
    contentRef.current = content;
  }, [title, content]);

  useEffect(() => {
    if (note) {
      setTitle(note.title || '');
      setContent(note.content || '');
    } else {
      setTitle('');
      setContent('');
    }
  }, [note]);

  // Debounced save function
  const debouncedSave = useCallback((noteId: string) => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    saveTimeoutRef.current = setTimeout(() => {
      onUpdate(noteId, titleRef.current, contentRef.current);
    }, 1000);
  }, [onUpdate]);

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle);
    onTitleChange(newTitle);
    if (note) {
      debouncedSave(note.id);
    }
  };

  const handleContentChange = (newContent: string) => {
    setContent(newContent);
    if (note) {
      debouncedSave(note.id);
    }
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, []);

  if (!note) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-950 p-8">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 mx-auto mb-6 rounded-xl bg-gray-800 flex items-center justify-center">
            <svg className="w-10 h-10 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">Select a note</h3>
          <p className="text-gray-400">Choose a note from the sidebar or create a new one</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-950 h-full">
      {/* Title Input */}
      <div className="border-b border-gray-800 px-8 py-6">
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="Untitled Note"
          className="w-full text-3xl font-bold outline-none border-none focus:ring-0 p-0 bg-transparent text-white placeholder-gray-600"
        />
      </div>

      {/* Rich Text Editor */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        <RichTextEditor
          content={content}
          onChange={handleContentChange}
          placeholder="Start writing your note..."
        />
      </div>

      {/* Auto-save indicator */}
      <div className="border-t border-gray-800 px-8 py-3 bg-gray-900/50">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-gray-400">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span>Saved</span>
          </div>
          <span className="text-gray-500">Auto-saved</span>
        </div>
      </div>
    </div>
  );
}

