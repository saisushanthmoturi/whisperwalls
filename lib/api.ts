// API configuration and utilities
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';

// Types for the API responses
export interface Note {
  id: string;
  content: string;
  lat: number;
  lng: number;
  userId?: string;
  likes: number;
  createdAt: string;
  updatedAt: string;
  isReported: boolean;
  reportCount: number;
  isLiked?: boolean; // Whether current user liked this note
  anonymousId?: string; // Anonymous identifier for the author
}

export interface User {
  id: string;
  nickname?: string;
  createdAt: string;
  noteCount: number;
}

// New interfaces for chat and matching system
export interface Match {
  id: string;
  userId1: string;
  userId2: string;
  noteId1: string;
  noteId2: string;
  status: 'pending' | 'active' | 'ended';
  createdAt: string;
  lastMessageAt?: string;
}

export interface ChatMessage {
  id: string;
  matchId: string;
  senderId: string;
  content: string;
  type: 'text' | 'identity_reveal' | 'system';
  isRead: boolean;
  createdAt: string;
}

export interface ChatRoom {
  id: string;
  match: Match;
  messages: ChatMessage[];
  participant: {
    anonymousId: string;
    isOnline: boolean;
    hasRevealedIdentity: boolean;
  };
}

export interface NoteLike {
  id: string;
  noteId: string;
  userId: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
  pagination?: {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
  };
}

export interface Stats {
  totalNotes: number;
  totalReports: number;
  totalLikes: number;
  totalUsers: number;
  averageLikesPerNote: string;
  notesLast24h: number;
  pendingReports: number;
  reportRate: string;
}

// API functions
class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`API request failed: ${url}`, error);
      throw error;
    }
  }

  // Health check
  async health(): Promise<{ status: string; timestamp: string; version: string }> {
    const response = await fetch(`${this.baseUrl}/health`);
    return response.json();
  }

  // Notes endpoints
  async getNotes(limit = 50, offset = 0, location?: { lat: number; lng: number; radius?: number }): Promise<ApiResponse<Note[]>> {
    let url = `/api/notes?limit=${limit}&offset=${offset}`;
    
    if (location) {
      url += `&lat=${location.lat}&lng=${location.lng}&radius=${location.radius || 1000}`;
    }
    
    return this.request<Note[]>(url);
  }

  async createNote(content: string, lat: number, lng: number, userId?: string): Promise<ApiResponse<Note>> {
    return this.request<Note>('/api/notes', {
      method: 'POST',
      body: JSON.stringify({ content, lat, lng, userId }),
    });
  }

  // Like/Unlike a note
  async likeNote(noteId: string): Promise<ApiResponse<{ liked: boolean; totalLikes: number }>> {
    return this.request<{ liked: boolean; totalLikes: number }>(`/api/notes/${noteId}/like`, {
      method: 'POST',
    });
  }

  async unlikeNote(noteId: string): Promise<ApiResponse<{ liked: boolean; totalLikes: number }>> {
    return this.request<{ liked: boolean; totalLikes: number }>(`/api/notes/${noteId}/like`, {
      method: 'DELETE',
    });
  }

  // Get user's liked notes
  async getLikedNotes(): Promise<ApiResponse<Note[]>> {
    return this.request<Note[]>('/api/notes/liked');
  }

  async reportNote(noteId: string, reason: string): Promise<ApiResponse<{ success: boolean }>> {
    return this.request<{ success: boolean }>(`/api/notes/${noteId}/report`, {
      method: 'POST',
      body: JSON.stringify({ reason }),
    });
  }

  async deleteNote(noteId: string): Promise<ApiResponse<{ success: boolean }>> {
    return this.request<{ success: boolean }>(`/api/notes/${noteId}`, {
      method: 'DELETE',
    });
  }

  // Users endpoints
  async createUser(nickname?: string): Promise<ApiResponse<User>> {
    return this.request<User>('/api/users', {
      method: 'POST',
      body: JSON.stringify({ nickname }),
    });
  }

  async getUser(userId: string): Promise<ApiResponse<User>> {
    return this.request<User>(`/api/users/${userId}`);
  }

  async getUserNotes(userId: string, limit = 20, offset = 0): Promise<ApiResponse<{ user: User; notes: Note[] }>> {
    return this.request<{ user: User; notes: Note[] }>(`/api/users/${userId}/notes?limit=${limit}&offset=${offset}`);
  }

  // Analytics endpoints
  async getStats(): Promise<ApiResponse<Stats>> {
    return this.request<Stats>('/api/stats');
  }

  async getLocationStats(lat: number, lng: number, radius = 1000): Promise<ApiResponse<Stats>> {
    return this.request<Stats>(`/api/location/stats?lat=${lat}&lng=${lng}&radius=${radius}`);
  }

  async getTrendingNotes(limit = 10): Promise<ApiResponse<Note[]>> {
    return this.request<Note[]>(`/api/trending?limit=${limit}`);
  }

  // Matching system
  async getMatches(): Promise<ApiResponse<Match[]>> {
    return this.request<Match[]>('/api/matches');
  }

  async createMatch(noteId1: string, noteId2: string): Promise<ApiResponse<Match>> {
    return this.request<Match>('/api/matches', {
      method: 'POST',
      body: JSON.stringify({ noteId1, noteId2 }),
    });
  }

  // Chat system
  async getChatRoom(matchId: string): Promise<ApiResponse<ChatRoom>> {
    return this.request<ChatRoom>(`/api/chat/${matchId}`);
  }

  async sendMessage(matchId: string, content: string, type: 'text' | 'identity_reveal' = 'text'): Promise<ApiResponse<ChatMessage>> {
    return this.request<ChatMessage>(`/api/chat/${matchId}/messages`, {
      method: 'POST',
      body: JSON.stringify({ content, type }),
    });
  }

  async markMessagesAsRead(matchId: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/api/chat/${matchId}/read`, {
      method: 'POST',
    });
  }

  async getUnreadCount(): Promise<ApiResponse<number>> {
    return this.request<number>('/api/chat/unread-count');
  }
}

// Create a singleton instance
export const apiClient = new ApiClient();

// Utility functions
export const formatTimestamp = (timestamp: string): string => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
  return `${Math.floor(diffMins / 1440)}d ago`;
};

export const formatLocation = (lat: number, lng: number): string => {
  return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
};

// Error handling utility
export const handleApiError = (error: unknown): string => {
  if (error && typeof error === 'object' && 'message' in error) {
    return String(error.message);
  }
  if (typeof error === 'string') {
    return error;
  }
  return 'An unexpected error occurred';
};
