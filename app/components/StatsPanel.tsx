"use client";

import React, { useState, useEffect } from 'react';
import { apiClient, Stats, handleApiError } from '../../lib/api';

export default function StatsPanel() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [healthStatus, setHealthStatus] = useState<string>('Checking...');

  const loadStats = async () => {
    try {
      setLoading(true);
      const response = await apiClient.getStats();
      if (response.success) {
        setStats(response.data);
      } else {
        setError('Failed to load stats');
      }
    } catch (err) {
      setError(handleApiError(err));
    } finally {
      setLoading(false);
    }
  };

  const checkHealth = async () => {
    try {
      const health = await apiClient.health();
      setHealthStatus(`✅ Connected (v${health.version})`);
    } catch (err) {
      setHealthStatus('❌ Backend Disconnected');
    }
  };

  useEffect(() => {
    loadStats();
    checkHealth();
    
    // Refresh stats every 30 seconds
    const interval = setInterval(() => {
      loadStats();
      checkHealth();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4">App Statistics</h3>
        <div className="animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">App Statistics</h3>
        <span className="text-sm font-mono bg-gray-100 px-2 py-1 rounded">
          {healthStatus}
        </span>
      </div>

      {error ? (
        <div className="text-red-600 text-sm">
          Error: {error}
          <button 
            onClick={loadStats}
            className="ml-2 text-blue-600 underline"
          >
            Retry
          </button>
        </div>
      ) : stats ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-rose-600">{stats.totalNotes}</div>
            <div className="text-sm text-gray-600">Total Whispers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{stats.totalLikes}</div>
            <div className="text-sm text-gray-600">Total Likes</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{stats.notesLast24h}</div>
            <div className="text-sm text-gray-600">Last 24h</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{stats.totalUsers}</div>
            <div className="text-sm text-gray-600">Users</div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
