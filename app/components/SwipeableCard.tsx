"use client";

import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { Note } from '@/lib/api';

interface SwipeableCardProps {
  note: Note;
  onLike: (noteId: string) => void;
  onPass: (noteId: string) => void;
  onChat: (noteId: string) => void;
  isLiked?: boolean;
  canStartChat?: boolean;
}

export default function SwipeableCard({ 
  note, 
  onLike, 
  onPass, 
  onChat, 
  isLiked = false,
  canStartChat = false 
}: SwipeableCardProps) {
  const [exitX, setExitX] = useState(0);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]);
  
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDragEnd = (event: unknown, info: PanInfo) => {
    const swipeThreshold = 100;
    
    if (info.offset.x > swipeThreshold) {
      // Swiped right - Like
      setExitX(200);
      onLike(note.id);
    } else if (info.offset.x < -swipeThreshold) {
      // Swiped left - Pass
      setExitX(-200);
      onPass(note.id);
    }
  };

  const handleLike = () => {
    setExitX(200);
    onLike(note.id);
  };

  const handlePass = () => {
    setExitX(-200);
    onPass(note.id);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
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

  const getLocationString = (lat: number, lng: number) => {
    return `${lat.toFixed(3)}, ${lng.toFixed(3)}`;
  };

  return (
    <motion.div
      ref={cardRef}
      className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
      style={{ x, rotate, opacity }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      animate={exitX !== 0 ? { x: exitX } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="w-full h-full bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
        {/* Card Header */}
        <div className="bg-gradient-to-r from-rose-500 to-purple-600 p-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-lg">👤</span>
              </div>
              <div>
                <p className="font-semibold text-sm">Anonymous Whisper</p>
                <p className="text-xs opacity-90">{formatDate(note.createdAt)}</p>
              </div>
            </div>
            {canStartChat && (
              <button
                onClick={() => onChat(note.id)}
                className="bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
              >
                💬
              </button>
            )}
          </div>
        </div>

        {/* Card Content */}
        <div className="p-6 flex-1 flex flex-col justify-between h-[calc(100%-120px)]">
          {/* Main Content */}
          <div className="space-y-4">
            <blockquote className="text-gray-800 text-lg leading-relaxed font-medium italic">
              &quot;{note.content}&quot;
            </blockquote>
            
            {/* Location Info */}
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span>📍</span>
              <span>{getLocationString(note.lat, note.lng)}</span>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <span className={isLiked ? "❤️" : "🤍"}></span>
                <span>{note.likes}</span>
              </div>
              {note.reportCount > 0 && (
                <div className="flex items-center space-x-1">
                  <span>⚠️</span>
                  <span>{note.reportCount}</span>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-6 pt-4">
            <button
              onClick={handlePass}
              className="w-16 h-16 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-2xl transition-colors"
            >
              ❌
            </button>
            <button
              onClick={handleLike}
              className="w-16 h-16 bg-rose-500 hover:bg-rose-600 rounded-full flex items-center justify-center text-2xl transition-colors"
            >
              ❤️
            </button>
          </div>
        </div>

        {/* Swipe Indicators */}
        <motion.div
          className="absolute top-1/2 left-8 transform -translate-y-1/2 bg-green-500 text-white px-4 py-2 rounded-full font-bold text-lg"
          style={{ 
            opacity: useTransform(x, [10, 100], [0, 1]),
            scale: useTransform(x, [10, 100], [0.8, 1])
          }}
        >
          LIKE ❤️
        </motion.div>
        
        <motion.div
          className="absolute top-1/2 right-8 transform -translate-y-1/2 bg-red-500 text-white px-4 py-2 rounded-full font-bold text-lg"
          style={{ 
            opacity: useTransform(x, [-100, -10], [1, 0]),
            scale: useTransform(x, [-100, -10], [1, 0.8])
          }}
        >
          PASS ❌
        </motion.div>
      </div>
    </motion.div>
  );
}
