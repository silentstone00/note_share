'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { validateLink, generateLinkSuggestions, generateRandomLink } from '@/lib/utils';
import { checkLinkExists, createUser } from '@/lib/firestore';

export default function LinkInput() {
  const [link, setLink] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuggestions([]);

    if (!link.trim()) {
      // Generate random link if empty
      const randomLink = generateRandomLink();
      await createUserAndRedirect(randomLink);
      return;
    }

    const trimmedLink = link.trim().toLowerCase();

    if (!validateLink(trimmedLink)) {
      setError('Link can only contain letters, numbers, hyphens, and underscores (3-50 characters)');
      return;
    }

    setLoading(true);

    try {
      const exists = await checkLinkExists(trimmedLink);
      
      if (exists) {
        const altSuggestions = generateLinkSuggestions(trimmedLink);
        setSuggestions(altSuggestions);
        setError('This link is already taken. Try one of these:');
      } else {
        await createUserAndRedirect(trimmedLink);
      }
    } catch (err) {
      setError('Failed to check link. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const createUserAndRedirect = async (userLink: string) => {
    try {
      const success = await createUser(userLink);
      if (success) {
        router.push(`/notes/${userLink}`);
      } else {
        setError('Failed to create link. Please try again.');
      }
    } catch (err) {
      setError('Failed to create link. Please try again.');
      console.error(err);
    }
  };

  const handleSuggestionClick = async (suggestedLink: string) => {
    setLink(suggestedLink);
    setSuggestions([]);
    setError('');
    await createUserAndRedirect(suggestedLink);
  };

  const handleAccessExisting = () => {
    if (link.trim() && validateLink(link.trim())) {
      router.push(`/notes/${link.trim().toLowerCase()}`);
    } else {
      setError('Please enter a valid link');
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="link" className="block text-sm font-medium text-gray-400 mb-3">
            Your Unique Link
          </label>
          <div className="flex gap-3">
            <input
              id="link"
              type="text"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="my-notes"
              className="flex-1 px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none text-white placeholder-gray-500 transition-all"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium shadow-lg shadow-cyan-500/20"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {error && suggestions.length === 0 && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
            <p className="text-sm text-red-400 flex items-center gap-2">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </p>
          </div>
        )}

        {suggestions.length > 0 && (
          <div className="space-y-3 p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
            <p className="text-sm text-amber-400 flex items-center gap-2">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              This link is taken. Try one of these:
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="px-3 py-1.5 text-sm bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg transition-all text-white"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleSubmit}
            className="flex-1 px-4 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-all font-medium flex items-center justify-center gap-2"
            disabled={loading}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Create New Link
          </button>
          <button
            type="button"
            onClick={handleAccessExisting}
            className="flex-1 px-4 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 border border-gray-700 rounded-lg transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading || !link.trim()}
          >
            Access Existing
          </button>
        </div>
      </form>
    </div>
  );
}

