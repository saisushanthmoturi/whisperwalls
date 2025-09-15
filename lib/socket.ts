"use client";

import { io, Socket } from 'socket.io-client';

class SocketClient {
  private socket: Socket | null = null;
  private userId: string | null = null;

  connect(userId: string) {
    if (this.socket?.connected && this.userId === userId) {
      return;
    }

    this.userId = userId;
    const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3002';
    
    this.socket = io(socketUrl, {
      auth: {
        userId: userId
      },
      transports: ['websocket', 'polling']
    });

    this.socket.on('connect', () => {
      console.log('Connected to chat server');
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from chat server');
    });

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.userId = null;
    }
  }

  // Join a chat room
  joinChatRoom(matchId: string) {
    if (this.socket) {
      this.socket.emit('join_chat', { matchId });
    }
  }

  // Leave a chat room
  leaveChatRoom(matchId: string) {
    if (this.socket) {
      this.socket.emit('leave_chat', { matchId });
    }
  }

  // Send a message
  sendMessage(matchId: string, content: string, type: 'text' | 'identity_reveal' = 'text') {
    if (this.socket) {
      this.socket.emit('send_message', {
        matchId,
        content,
        type,
        timestamp: new Date().toISOString()
      });
    }
  }

  // Send typing indicator
  sendTyping(matchId: string, isTyping: boolean) {
    if (this.socket) {
      this.socket.emit('typing', { matchId, isTyping });
    }
  }

  // Listen for new messages
  onMessage(callback: (message: {
    id: string;
    matchId: string;
    senderId: string;
    content: string;
    type: 'text' | 'identity_reveal' | 'system';
    isRead: boolean;
    createdAt: string;
  }) => void) {
    if (this.socket) {
      this.socket.on('new_message', callback);
    }
  }

  // Listen for typing indicators
  onTyping(callback: (data: { matchId: string; isTyping: boolean; userId: string }) => void) {
    if (this.socket) {
      this.socket.on('user_typing', callback);
    }
  }

  // Listen for user online status
  onUserStatus(callback: (data: { userId: string; isOnline: boolean }) => void) {
    if (this.socket) {
      this.socket.on('user_status', callback);
    }
  }

  // Listen for match notifications
  onNewMatch(callback: (match: {
    id: string;
    userId1: string;
    userId2: string;
    noteId1: string;
    noteId2: string;
    status: 'pending' | 'active' | 'ended';
    createdAt: string;
  }) => void) {
    if (this.socket) {
      this.socket.on('new_match', callback);
    }
  }

  // Remove all listeners
  removeAllListeners() {
    if (this.socket) {
      this.socket.removeAllListeners();
    }
  }

  // Get connection status
  isConnected(): boolean {
    return this.socket?.connected || false;
  }
}

// Export a singleton instance
export const socketClient = new SocketClient();

// Hook for React components
import { useEffect, useRef } from 'react';

export function useSocket(userId?: string) {
  const socketRef = useRef<SocketClient>(socketClient);

  useEffect(() => {
    if (userId) {
      socketRef.current.connect(userId);
    }

    return () => {
      // Don't disconnect on unmount, keep connection alive for app
      // socketRef.current.disconnect();
    };
  }, [userId]);

  return socketRef.current;
}

// Chat-specific hook
export function useChat(matchId: string, userId?: string) {
  const socket = useSocket(userId);

  useEffect(() => {
    if (matchId && socket.isConnected()) {
      socket.joinChatRoom(matchId);

      return () => {
        socket.leaveChatRoom(matchId);
      };
    }
  }, [matchId, socket]);

  return socket;
}
