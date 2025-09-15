"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatRoom, ChatMessage, apiClient } from '@/lib/api';
import { useAuth } from '../../contexts/AuthContext';

interface AnonymousChatProps {
  matchId: string;
  onClose: () => void;
  isOpen: boolean;
}

export default function AnonymousChat({ matchId, onClose, isOpen }: AnonymousChatProps) {
  const { user } = useAuth();
  const [chatRoom, setChatRoom] = useState<ChatRoom | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [showIdentityReveal, setShowIdentityReveal] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const initializeChatRoom = async () => {
      setIsLoading(true);
      try {
        const response = await apiClient.getChatRoom(matchId);
        if (response.success) {
          setChatRoom(response.data);
          setMessages(response.data.messages);
        }
      } catch (error) {
        console.error('Failed to load chat room:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (isOpen && matchId) {
      initializeChatRoom();
      // Mark messages as read when chat opens
      apiClient.markMessagesAsRead(matchId);
    }
  }, [isOpen, matchId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Remove the duplicate loadChatRoom function since it's now inline

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || isSending) return;

    const messageText = newMessage.trim();
    setNewMessage('');
    setIsSending(true);

    try {
      const response = await apiClient.sendMessage(matchId, messageText);
      if (response.success) {
        setMessages(prev => [...prev, response.data]);
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      setNewMessage(messageText); // Restore message on error
    } finally {
      setIsSending(false);
    }
  };

  const handleRevealIdentity = async () => {
    setIsSending(true);
    try {
      const response = await apiClient.sendMessage(
        matchId, 
        `Hi! I'm ${user?.nickname || 'Anonymous'}. I'd like to reveal my identity and get to know you better!`,
        'identity_reveal'
      );
      if (response.success) {
        setMessages(prev => [...prev, response.data]);
        setShowIdentityReveal(false);
      }
    } catch (error) {
      console.error('Failed to reveal identity:', error);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatMessageTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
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
                <h3 className="font-semibold">Anonymous Chat</h3>
                <p className="text-xs opacity-90">
                  {chatRoom?.participant.isOnline ? '🟢 Online' : '🔴 Offline'}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white text-xl"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {isLoading ? (
              <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
              </div>
            ) : (
              <>
                {/* Welcome Message */}
                <div className="text-center text-sm text-gray-500 bg-gray-50 rounded-lg p-3">
                  <p>🎭 You&apos;re chatting anonymously!</p>
                  <p>Only reveal your identity when you feel comfortable.</p>
                </div>

                {messages.map((message) => {
                  const isOwn = message.senderId === user?.id;
                  const senderName = isOwn 
                    ? 'You' 
                    : generateAnonymousName(message.senderId);

                  return (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                          isOwn
                            ? 'bg-purple-500 text-white'
                            : 'bg-gray-100 text-gray-800'
                        } ${
                          message.type === 'identity_reveal'
                            ? 'border-2 border-yellow-400 bg-gradient-to-r from-yellow-100 to-orange-100 text-gray-800'
                            : ''
                        }`}
                      >
                        {message.type === 'identity_reveal' && (
                          <div className="flex items-center space-x-1 text-xs font-semibold text-yellow-700 mb-1">
                            <span>🎭</span>
                            <span>Identity Reveal</span>
                          </div>
                        )}
                        <p className="text-sm">{message.content}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className={`text-xs ${isOwn ? 'text-purple-200' : 'text-gray-500'}`}>
                            {senderName}
                          </span>
                          <span className={`text-xs ${isOwn ? 'text-purple-200' : 'text-gray-500'}`}>
                            {formatMessageTime(message.createdAt)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}

                {/* Typing indicator can be added later when real-time is implemented */}

                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* Identity Reveal Button */}
          {!showIdentityReveal && (
            <div className="px-4 pb-2">
              <button
                onClick={() => setShowIdentityReveal(true)}
                className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-2 px-4 rounded-lg text-sm font-semibold hover:from-yellow-500 hover:to-orange-600 transition-all"
              >
                🎭 Reveal Your Identity
              </button>
            </div>
          )}

          {/* Identity Reveal Confirmation */}
          {showIdentityReveal && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="px-4 pb-2 bg-yellow-50 border-t border-yellow-200"
            >
              <div className="py-3 text-center">
                <p className="text-sm text-gray-700 mb-3">
                  Are you sure you want to reveal your identity?
                </p>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setShowIdentityReveal(false)}
                    className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg text-sm hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleRevealIdentity}
                    disabled={isSending}
                    className="flex-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-2 px-4 rounded-lg text-sm hover:from-yellow-500 hover:to-orange-600 disabled:opacity-50"
                  >
                    Yes, Reveal
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Message Input */}
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <div className="flex space-x-2">
              <input
                ref={inputRef}
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your anonymous message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                disabled={isSending}
              />
              <button
                onClick={handleSendMessage}
                disabled={!newMessage.trim() || isSending}
                className="bg-purple-500 text-white px-6 py-2 rounded-full hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isSending ? '⏳' : '📤'}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
