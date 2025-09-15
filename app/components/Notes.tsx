"use client";

import React, { useState, useEffect } from 'react';
import { apiClient, Note, formatTimestamp, formatLocation, handleApiError } from '../../lib/api';
import { useAuth } from '../../contexts/AuthContext';

interface NotesProps {
  userLocation?: { lat: number; lng: number };
}

export default function Notes({ userLocation }: NotesProps) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newNote, setNewNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user, isAuthenticated } = useAuth();

  const loadNotes = async () => {
    try {
      setLoading(true);
      const response = await apiClient.getNotes();
      if (response.success) {
        setNotes(response.data);
      } else {
        setError('Failed to load notes');
      }
    } catch (err) {
      setError(handleApiError(err));
    } finally {
      setLoading(false);
    }
  };

  const createNote = async () => {
    if (!newNote.trim() || !userLocation) return;

    try {
      setIsSubmitting(true);
      const response = await apiClient.createNote(
        newNote.trim(),
        userLocation.lat,
        userLocation.lng,
        user?.id
      );
      
      if (response.success) {
        setNewNote('');
        await loadNotes(); // Refresh notes
      } else {
        setError('Failed to create note');
      }
    } catch (err) {
      setError(handleApiError(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const likeNote = async (noteId: string) => {
    try {
      const response = await apiClient.likeNote(noteId);
      if (response.success) {
        await loadNotes(); // Refresh notes to show updated likes
      }
    } catch (err) {
      console.error('Failed to like note:', err);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-500"></div>
        <span className="ml-2">Loading notes...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 m-4">
        <p className="text-red-800">Error: {error}</p>
        <button 
          onClick={() => { setError(null); loadNotes(); }}
          className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Whispers Near You</h2>
      
      {/* Create Note Form */}
      {userLocation && isAuthenticated && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">Share a Whisper</h3>
          <textarea
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="What's on your mind? (Max 500 characters)"
            maxLength={500}
            className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
            rows={4}
          />
          <div className="flex justify-between items-center mt-4">
            <span className="text-sm text-gray-500">
              {newNote.length}/500 characters
            </span>
            <button
              onClick={createNote}
              disabled={!newNote.trim() || isSubmitting}
              className="px-6 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sharing...' : 'Share Whisper'}
            </button>
          </div>
        </div>
      )}

      {/* Location Status */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        {userLocation ? (
          <p className="text-blue-800">
            📍 Your location: {formatLocation(userLocation.lat, userLocation.lng)}
          </p>
        ) : (
          <p className="text-blue-800">
            📍 Location access needed to create notes
          </p>
        )}
        {!isAuthenticated && (
          <p className="text-blue-800 mt-2">
            🔐 Please <a href="/auth/login" className="underline font-semibold">create an identity</a> to share whispers
          </p>
        )}
      </div>

      {/* Notes List */}
      <div className="space-y-4">
        {notes.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No whispers found. Be the first to share one!</p>
          </div>
        ) : (
          notes.map((note) => (
            <div key={note.id} className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-800 mb-4 text-lg leading-relaxed">
                {note.content}
              </p>
              <div className="flex justify-between items-center text-sm text-gray-500">
                <div className="flex items-center gap-4">
                  <span>📍 {formatLocation(note.lat, note.lng)}</span>
                  <span>🕒 {formatTimestamp(note.createdAt)}</span>
                </div>
                <button
                  onClick={() => likeNote(note.id)}
                  className="flex items-center gap-1 px-3 py-1 rounded-full bg-gray-100 hover:bg-rose-100 hover:text-rose-600 transition-colors"
                >
                  ❤️ {note.likes}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Refresh Button */}
      <div className="text-center mt-6">
        <button
          onClick={loadNotes}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
        >
          Refresh Notes
        </button>
      </div>
    </div>
  );
}
