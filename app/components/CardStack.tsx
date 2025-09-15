"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SwipeableCard from './SwipeableCard';
import { Note, apiClient } from '@/lib/api';

interface CardStackProps {
  notes: Note[];
  onLike: (noteId: string) => Promise<void>;
  onPass: (noteId: string) => void;
  onStartChat: (noteId: string) => void;
  onRefresh: () => void;
}

export default function CardStack({ notes, onLike, onPass, onStartChat, onRefresh }: CardStackProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedNotes, setLikedNotes] = useState<Set<string>>(new Set());
  const [matchedNotes, setMatchedNotes] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUserLikes();
  }, []);

  const loadUserLikes = async () => {
    try {
      const response = await apiClient.getLikedNotes();
      if (response.success) {
        const likedIds = new Set(response.data.map(note => note.id));
        setLikedNotes(likedIds);
      }
    } catch (error) {
      console.error('Failed to load liked notes:', error);
    }
  };

  const handleLike = async (noteId: string) => {
    setLoading(true);
    try {
      await onLike(noteId);
      setLikedNotes(prev => new Set([...prev, noteId]));
      
      // Check if this creates a match
      const note = notes.find(n => n.id === noteId);
      if (note && likedNotes.has(note.id)) {
        setMatchedNotes(prev => new Set([...prev, noteId]));
        // Show match notification
        showMatchNotification();
      }
      
      setCurrentIndex(prev => prev + 1);
    } catch (error) {
      console.error('Failed to like note:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePass = (noteId: string) => {
    onPass(noteId);
    setCurrentIndex(prev => prev + 1);
  };

  const showMatchNotification = () => {
    // Create a temporary match notification
    const notification = document.createElement('div');
    notification.className = 'fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-pink-500 to-purple-600 text-white p-6 rounded-2xl shadow-2xl z-[9999] text-center';
    notification.innerHTML = `
      <div class="text-4xl mb-2">🎉</div>
      <div class="text-xl font-bold mb-2">It's a Match!</div>
      <div class="text-sm opacity-90">You can now start chatting anonymously</div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  };

  const currentNote = notes[currentIndex];
  const visibleCards = notes.slice(currentIndex, currentIndex + 3);

  if (!currentNote) {
    return (
      <div className="w-full max-w-sm mx-auto h-[600px] flex flex-col items-center justify-center text-center space-y-4">
        <div className="text-6xl">🎉</div>
        <h3 className="text-xl font-semibold text-gray-800">All caught up!</h3>
        <p className="text-gray-600">You&apos;ve seen all available whispers in your area.</p>
        <button
          onClick={onRefresh}
          className="bg-rose-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-rose-600 transition-colors"
        >
          🔄 Refresh
        </button>
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-sm mx-auto h-[600px]">
      <AnimatePresence>
        {visibleCards.map((note, index) => (
          <motion.div
            key={note.id}
            className="absolute inset-0"
            initial={{ scale: 0.95, y: index * 4, opacity: 0.8 }}
            animate={{ 
              scale: index === 0 ? 1 : 0.95 - (index * 0.02),
              y: index * 4,
              opacity: index === 0 ? 1 : 0.8 - (index * 0.2),
              zIndex: visibleCards.length - index
            }}
            exit={{ 
              x: 300, 
              opacity: 0,
              transition: { duration: 0.3 }
            }}
            style={{ zIndex: visibleCards.length - index }}
          >
            {index === 0 && (
              <SwipeableCard
                note={note}
                onLike={handleLike}
                onPass={handlePass}
                onChat={onStartChat}
                isLiked={likedNotes.has(note.id)}
                canStartChat={matchedNotes.has(note.id)}
              />
            )}
            {index > 0 && (
              <div className="w-full h-full bg-white rounded-2xl shadow-lg border border-gray-200">
                <div className="p-6">
                  <div className="text-gray-400 text-center">Next whisper...</div>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Loading Overlay */}
      {loading && (
        <div className="absolute inset-0 bg-black/20 rounded-2xl flex items-center justify-center z-50">
          <div className="bg-white rounded-full p-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-500"></div>
          </div>
        </div>
      )}

      {/* Bottom Actions */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-4 z-10">
        <button
          onClick={() => handlePass(currentNote.id)}
          disabled={loading}
          className="w-12 h-12 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center text-xl hover:border-red-400 transition-colors disabled:opacity-50"
        >
          ❌
        </button>
        <button
          onClick={() => handleLike(currentNote.id)}
          disabled={loading}
          className="w-12 h-12 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center text-xl hover:border-green-400 transition-colors disabled:opacity-50"
        >
          ❤️
        </button>
      </div>

      {/* Cards Counter */}
      <div className="absolute top-4 right-4 bg-black/20 text-white px-3 py-1 rounded-full text-sm z-10">
        {currentIndex + 1} / {notes.length}
      </div>
    </div>
  );
}
