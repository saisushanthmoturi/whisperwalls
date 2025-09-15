"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { apiClient, Note, formatTimestamp, formatLocation } from '../../lib/api';
import { useLocation } from '../../hooks/useLocation';

export default function ExplorePage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchRadius, setSearchRadius] = useState(1000); // meters
  const { location } = useLocation();

  const loadNotes = async () => {
    try {
      setLoading(true);
      const response = await apiClient.getNotes();
      if (response.success) {
        setNotes(response.data);
      }
    } catch (error) {
      console.error('Failed to load notes:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="size-8 rounded-xl bg-rose-500 flex items-center justify-center shadow-sm">
                <div className="size-4 rounded-full bg-white/95" />
              </div>
              <span className="text-xl font-semibold text-rose-600">Whisper Walls</span>
            </Link>
            <nav className="flex items-center gap-6">
              <Link href="/explore" className="text-rose-600 font-semibold border-b-2 border-rose-600">
                Explore
              </Link>
              <Link href="/whispers" className="text-gray-600 hover:text-gray-900">
                Whispers
              </Link>
              <Link href="/features" className="text-gray-600 hover:text-gray-900">
                Features
              </Link>
              <Link href="/auth/login" className="px-4 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600">
                Login
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Explore Whispers</h1>
          <p className="text-lg text-gray-600">Discover anonymous notes and messages from around the world</p>
        </div>

        {/* Search Controls */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">Search Settings</h2>
          <div className="flex items-center gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Radius
              </label>
              <select 
                value={searchRadius} 
                onChange={(e) => setSearchRadius(Number(e.target.value))}
                className="border border-gray-300 rounded-lg px-3 py-2"
              >
                <option value={500}>500m</option>
                <option value={1000}>1km</option>
                <option value={5000}>5km</option>
                <option value={10000}>10km</option>
                <option value={50000}>50km</option>
              </select>
            </div>
            {location && (
              <div className="text-sm text-gray-600">
                <p>📍 Searching near: {formatLocation(location.lat, location.lng)}</p>
              </div>
            )}
          </div>
        </div>

        {/* Notes Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-500"></div>
            <span className="ml-3">Loading whispers...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <div key={note.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="mb-4">
                  <p className="text-gray-800 leading-relaxed">{note.content}</p>
                </div>
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <div>
                    <p>📍 {formatLocation(note.lat, note.lng)}</p>
                    <p>🕒 {formatTimestamp(note.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1">
                      ❤️ {note.likes}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {notes.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No whispers found in this area.</p>
            <Link 
              href="/whispers" 
              className="mt-4 inline-block px-6 py-3 bg-rose-500 text-white rounded-lg hover:bg-rose-600"
            >
              Create the First Whisper
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
