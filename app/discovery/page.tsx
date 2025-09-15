"use client";

import React, { useState, useEffect } from 'react';
import { Note, apiClient } from '@/lib/api';
import { useAuth } from '../../contexts/AuthContext';
import CardStack from '../components/CardStack';
import ChatList from '../components/ChatList';

export default function DiscoveryPage() {
  const { user, isAuthenticated, location, requestLocation } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [showChatList, setShowChatList] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [stats, setStats] = useState({
    totalLikes: 0,
    totalMatches: 0,
    todayLikes: 0
  });

  const loadNearbyNotes = async () => {
    setLoading(true);
    try {
      const response = await apiClient.getNotes(50, 0, 
        location ? { lat: location.lat, lng: location.lng, radius: 5000 } : undefined
      );
      
      if (response.success) {
        // Filter out user's own notes and shuffle for discovery
        const otherNotes = response.data
          .filter(note => note.userId !== user?.id)
          .sort(() => Math.random() - 0.5);
        setNotes(otherNotes);
      }
    } catch (error) {
      console.error('Failed to load notes:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadNearbyNotes();
      loadUnreadCount();
      loadUserStats();
    }
  }, [isAuthenticated, location]); // Keep original dependencies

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

  const loadUserStats = async () => {
    try {
      // This would be a new API endpoint for user-specific stats
      // For now, we'll use mock data
      setStats({
        totalLikes: 0,
        totalMatches: 0,
        todayLikes: 0
      });
    } catch (error) {
      console.error('Failed to load user stats:', error);
    }
  };

  const handleLike = async (noteId: string) => {
    try {
      const response = await apiClient.likeNote(noteId);
      if (response.success) {
        setStats(prev => ({
          ...prev,
          totalLikes: prev.totalLikes + 1,
          todayLikes: prev.todayLikes + 1
        }));

        // Check if this creates a match
        if (response.data.liked) {
          // This would trigger match creation in a real app
          console.log('Potential match created!');
        }
      }
    } catch (error) {
      console.error('Failed to like note:', error);
    }
  };

  const handlePass = (noteId: string) => {
    console.log('Passed on note:', noteId);
    // Could track this for analytics
  };

  const handleStartChat = () => {
    // This would open the chat with the matched user
    setShowChatList(true);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-100 via-purple-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center p-8">
          <div className="text-6xl mb-4">🔐</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Login Required</h2>
          <p className="text-gray-600">Please log in to discover and connect with other whispers.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-purple-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-white/20 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-rose-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">W</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Whisper Discovery</h1>
                <p className="text-sm text-gray-600">Find your anonymous connections</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Stats */}
              <div className="hidden md:flex items-center space-x-4 text-sm">
                <div className="text-center">
                  <div className="font-semibold text-rose-600">{stats.totalLikes}</div>
                  <div className="text-gray-500">Likes</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-purple-600">{stats.totalMatches}</div>
                  <div className="text-gray-500">Matches</div>
                </div>
              </div>

              {/* Chat Button */}
              <button
                onClick={() => setShowChatList(true)}
                className="relative bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
              >
                💬 Chats
                {unreadCount > 0 && (
                  <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    {unreadCount}
                  </div>
                )}
              </button>

              {/* Location Button */}
              {!location && (
                <button
                  onClick={requestLocation}
                  className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm hover:bg-blue-600 transition-colors"
                >
                  📍 Enable Location
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Card Stack */}
          <div className="flex-1 flex items-center justify-center">
            {loading ? (
              <div className="flex flex-col items-center space-y-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500"></div>
                <p className="text-gray-600">Loading whispers...</p>
              </div>
            ) : (
              <CardStack
                notes={notes}
                onLike={handleLike}
                onPass={handlePass}
                onStartChat={handleStartChat}
                onRefresh={loadNearbyNotes}
              />
            )}
          </div>

          {/* Sidebar - Tips and Instructions */}
          <div className="lg:w-80 space-y-6">
            {/* How it works */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <span className="mr-2">💡</span>
                How it works
              </h3>
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-start space-x-3">
                  <span className="text-green-500">❤️</span>
                  <div>
                    <p className="font-medium">Swipe right or tap ❤️ to like</p>
                    <p>Show interest in someone&apos;s whisper</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-red-500">❌</span>
                  <div>
                    <p className="font-medium">Swipe left or tap ❌ to pass</p>
                    <p>Skip whispers that don&apos;t interest you</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-purple-500">💬</span>
                  <div>
                    <p className="font-medium">Chat when you match</p>
                    <p>If you both like each other&apos;s whispers, you can chat anonymously</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-yellow-500">🎭</span>
                  <div>
                    <p className="font-medium">Reveal identity when ready</p>
                    <p>Your identity stays hidden until you choose to reveal it</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Today's Stats */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <span className="mr-2">📊</span>
                Today&apos;s Activity
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Likes given</span>
                  <span className="font-semibold text-rose-600">{stats.todayLikes}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">New matches</span>
                  <span className="font-semibold text-purple-600">0</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Messages sent</span>
                  <span className="font-semibold text-blue-600">0</span>
                </div>
              </div>
            </div>

            {/* Privacy Notice */}
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-6 border border-yellow-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center">
                <span className="mr-2">🔒</span>
                Privacy First
              </h3>
              <p className="text-sm text-gray-700">
                Your identity is completely anonymous until you choose to reveal it. 
                We never share personal information without your explicit consent.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Chat List Modal */}
      <ChatList
        isOpen={showChatList}
        onClose={() => setShowChatList(false)}
      />
    </div>
  );
}
