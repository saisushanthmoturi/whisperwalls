"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Match, apiClient } from '@/lib/api';
import { useAuth } from '../../contexts/AuthContext';
import AnonymousChat from './AnonymousChat';

interface ChatListProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ChatList({ isOpen, onClose }: ChatListProps) {
  const { user } = useAuth();
  const [matches, setMatches] = useState<Match[]>([]);
  const [selectedMatch, setSelectedMatch] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (isOpen) {
      loadMatches();
      loadUnreadCount();
    }
  }, [isOpen]);

  const loadMatches = async () => {
    setLoading(true);
    try {
      const response = await apiClient.getMatches();
      if (response.success) {
        setMatches(response.data);
      }
    } catch (error) {
      console.error('Failed to load matches:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUnreadCount = async () => {
    try {
      const response = await apiClient.getUnreadCount();
      if (response.success) {
        setUnreadCount(response.data);
      }
    } catch (error) {
      console.error('Failed to load unread count:', error);
    }
  };

  const formatLastMessage = (lastMessageAt?: string) => {
    if (!lastMessageAt) return 'Start chatting!';
    
    const date = new Date(lastMessageAt);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffTime / (1000 * 60));

    if (diffDays > 0) return `${diffDays}d ago`;
    if (diffHours > 0) return `${diffHours}h ago`;
    if (diffMinutes > 0) return `${diffMinutes}m ago`;
    return 'Just now';
  };

  const generateAnonymousName = (userId: string) => {
    const adjectives = ['Mysterious', 'Curious', 'Gentle', 'Thoughtful', 'Creative', 'Wise', 'Brave', 'Kind'];
    const nouns = ['Whisper', 'Soul', 'Mind', 'Heart', 'Spirit', 'Voice', 'Dream', 'Star'];
    
    const hash = userId.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    
    const adjIndex = Math.abs(hash) % adjectives.length;
    const nounIndex = Math.abs(hash >> 8) % nouns.length;
    
    return `${adjectives[adjIndex]} ${nouns[nounIndex]}`;
  };

  const getOtherUserId = (match: Match) => {
    return match.userId1 === user?.id ? match.userId2 : match.userId1;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-md h-[600px] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-lg">💬</span>
              </div>
              <div>
                <h3 className="font-semibold">Your Matches</h3>
                <p className="text-xs opacity-90">Anonymous conversations</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {unreadCount > 0 && (
                <div className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {unreadCount}
                </div>
              )}
              <button
                onClick={onClose}
                className="text-white/80 hover:text-white text-xl"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Matches List */}
          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
              </div>
            ) : matches.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center p-6">
                <div className="text-6xl mb-4">💔</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">No matches yet</h3>
                <p className="text-gray-600 text-sm">
                  Like more whispers to find your anonymous connections!
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                {matches.map((match) => {
                  const otherUserId = getOtherUserId(match);
                  const anonymousName = generateAnonymousName(otherUserId);
                  
                  return (
                    <motion.div
                      key={match.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-4 hover:bg-gray-50 cursor-pointer border-b border-gray-100 transition-colors"
                      onClick={() => setSelectedMatch(match.id)}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold">
                          {anonymousName.split(' ').map(word => word[0]).join('')}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-gray-900 truncate">
                              {anonymousName}
                            </h4>
                            <span className="text-xs text-gray-500">
                              {formatLastMessage(match.lastMessageAt)}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-sm text-gray-600">
                              {match.status === 'active' ? '🟢 Active' : '🟡 Pending'}
                            </span>
                            {/* Show unread indicator (would come from real API) */}
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          </div>
                        </div>
                        <div className="text-gray-400">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Tips */}
          <div className="p-4 bg-gray-50 border-t border-gray-200">
            <div className="text-xs text-gray-600 text-center">
              <p>🎭 Your identity remains anonymous until you choose to reveal it</p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Anonymous Chat Modal */}
      {selectedMatch && (
        <AnonymousChat
          matchId={selectedMatch}
          onClose={() => setSelectedMatch(null)}
          isOpen={!!selectedMatch}
        />
      )}
    </AnimatePresence>
  );
}
