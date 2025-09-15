"use client";

import React, { useState, useEffect } from 'react';
import { apiClient, Note } from '@/lib/api';

interface ScanResult {
  type: 'qr_whisper' | 'location_scan' | 'visual_scan' | 'whisper_code' | 'unknown';
  data: string;
  location?: { lat: number; lng: number };
  whispers?: Note[];
  metadata?: Record<string, unknown>;
}

interface ScanDiscoveryProps {
  scanData: string;
  location?: { lat: number; lng: number };
  onClose: () => void;
  onCreateWhisper?: (content: string, location: { lat: number; lng: number }) => void;
}

export default function ScanDiscovery({ 
  scanData, 
  location, 
  onClose, 
  onCreateWhisper 
}: ScanDiscoveryProps) {
  const [result, setResult] = useState<ScanResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [newWhisperContent, setNewWhisperContent] = useState('');

  useEffect(() => {
    processScanData();
  }, [scanData]); // ESLint will warn about missing dependency, but processScanData depends on scanData which is already in deps

  const processScanData = async () => {
    setLoading(true);
    setError('');

    try {
      const result = await analyzeScanData(scanData, location);
      setResult(result);
      
      // If it's a location-based scan, fetch nearby whispers
      if (result.type === 'location_scan' && result.location) {
        await fetchNearbyWhispers(result.location);
      }
    } catch (err) {
      setError('Failed to process scan data');
      console.error('Scan processing error:', err);
    } finally {
      setLoading(false);
    }
  };

  const analyzeScanData = async (data: string, loc?: { lat: number; lng: number }): Promise<ScanResult> => {
    // Check if it's a Whisper Walls QR code
    if (data.startsWith('whisper://')) {
      return {
        type: 'whisper_code',
        data: data,
        location: loc,
        metadata: { url: data }
      };
    }

    // Check if it's a location scan
    if (data.startsWith('location_')) {
      const coords = data.split('_').slice(1);
      if (coords.length === 2) {
        const lat = parseFloat(coords[0]);
        const lng = parseFloat(coords[1]);
        return {
          type: 'location_scan',
          data: data,
          location: { lat, lng },
          metadata: { coordinates: { lat, lng } }
        };
      }
    }

    // Check if it's a visual scan
    if (data.startsWith('visual_')) {
      return {
        type: 'visual_scan',
        data: data,
        location: loc,
        metadata: { 
          scanTime: new Date().toISOString(),
          visualContext: 'object_detection'
        }
      };
    }

    // Check if it's a URL
    if (data.startsWith('http://') || data.startsWith('https://')) {
      // Extract location information from URL if it contains whisper data
      const url = new URL(data);
      const lat = url.searchParams.get('lat');
      const lng = url.searchParams.get('lng');
      
      if (lat && lng) {
        return {
          type: 'qr_whisper',
          data: data,
          location: { lat: parseFloat(lat), lng: parseFloat(lng) },
          metadata: { sourceUrl: data }
        };
      }
    }

    // Default to unknown
    return {
      type: 'unknown',
      data: data,
      location: loc,
      metadata: { rawData: data }
    };
  };

  const fetchNearbyWhispers = async (loc: { lat: number; lng: number }) => {
    try {
      const response = await apiClient.getNotes(20, 0, {
        lat: loc.lat,
        lng: loc.lng,
        radius: 500 // 500m radius for scanned locations
      });

      if (response.success && result) {
        setResult(prev => prev ? { ...prev, whispers: response.data } : null);
      }
    } catch (error) {
      console.error('Failed to fetch nearby whispers:', error);
    }
  };

  const handleCreateWhisper = () => {
    if (!newWhisperContent.trim() || !result?.location || !onCreateWhisper) return;
    
    onCreateWhisper(newWhisperContent.trim(), result.location);
    setNewWhisperContent('');
  };

  const generateWhisperURL = (whisper: Note) => {
    const baseUrl = window.location.origin;
    return `${baseUrl}/whispers?lat=${whisper.lat}&lng=${whisper.lng}&id=${whisper.id}`;
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
        <div className="bg-white rounded-lg p-8 max-w-sm w-full mx-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500 mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold mb-2">Processing Scan...</h3>
            <p className="text-gray-600">Analyzing scanned content</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
        <div className="bg-white rounded-lg p-8 max-w-sm w-full mx-4">
          <div className="text-center">
            <div className="text-red-500 text-4xl mb-4">⚠️</div>
            <h3 className="text-lg font-semibold mb-2">Scan Error</h3>
            <p className="text-gray-600 mb-4">{error}</p>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!result) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center overflow-y-auto">
      <div className="bg-white rounded-lg max-w-2xl w-full mx-4 my-8 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-rose-500 to-pink-500 text-white p-6 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">🔍 Scan Discovery</h2>
              <p className="text-rose-100 mt-1">
                {result.type === 'location_scan' && '📍 Location-based whispers'}
                {result.type === 'visual_scan' && '📸 Visual discovery'}
                {result.type === 'whisper_code' && '📱 Whisper QR Code'}
                {result.type === 'qr_whisper' && '🌐 Whisper Link'}
                {result.type === 'unknown' && '❓ Unknown content'}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 text-2xl"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Location Info */}
          {result.location && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-blue-900 mb-2">📍 Scanned Location</h3>
              <p className="text-blue-800">
                {result.location.lat.toFixed(6)}, {result.location.lng.toFixed(6)}
              </p>
            </div>
          )}

          {/* Nearby Whispers */}
          {result.whispers && result.whispers.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">
                💫 Nearby Whispers ({result.whispers.length})
              </h3>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {result.whispers.map((whisper: Note, index: number) => (
                  <div key={whisper.id || index} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <p className="text-gray-800 mb-2">{whisper.content}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{new Date(whisper.createdAt).toLocaleDateString()}</span>
                      <div className="flex items-center gap-2">
                        <span>❤️ {whisper.likes}</span>
                        <button
                          onClick={() => navigator.clipboard.writeText(generateWhisperURL(whisper))}
                          className="text-blue-500 hover:text-blue-700"
                        >
                          📋 Copy Link
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* No Whispers Found */}
          {result.whispers && result.whispers.length === 0 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <div className="text-center">
                <div className="text-yellow-500 text-3xl mb-2">🔍</div>
                <h3 className="font-semibold text-yellow-900 mb-2">No Whispers Found</h3>
                <p className="text-yellow-800 text-sm">
                  No whispers discovered at this location. Be the first to leave one!
                </p>
              </div>
            </div>
          )}

          {/* Create New Whisper */}
          {result.location && onCreateWhisper && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-green-900 mb-3">✨ Leave a Whisper Here</h3>
              <textarea
                value={newWhisperContent}
                onChange={(e) => setNewWhisperContent(e.target.value)}
                placeholder="Share your thoughts at this location..."
                className="w-full h-24 p-3 border border-green-300 rounded-lg resize-none focus:ring-2 focus:ring-green-500"
                maxLength={500}
              />
              <div className="flex items-center justify-between mt-2">
                <span className="text-sm text-green-600">
                  {newWhisperContent.length}/500 characters
                </span>
                <button
                  onClick={handleCreateWhisper}
                  disabled={!newWhisperContent.trim()}
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Post Whisper
                </button>
              </div>
            </div>
          )}

          {/* Scan Metadata */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-3">📋 Scan Details</h3>
            <div className="text-sm space-y-2">
              <div>
                <span className="font-medium">Type:</span> 
                <span className="ml-2 px-2 py-1 bg-gray-200 rounded text-xs">
                  {result.type.replace('_', ' ').toUpperCase()}
                </span>
              </div>
              <div>
                <span className="font-medium">Data:</span>
                <div className="mt-1 p-2 bg-white border rounded text-xs break-all">
                  {result.data}
                </div>
              </div>
              {result.metadata && Object.keys(result.metadata).length > 0 && (
                <div>
                  <span className="font-medium">Metadata:</span>
                  <div className="mt-1 p-2 bg-white border rounded text-xs">
                    <pre>{JSON.stringify(result.metadata, null, 2)}</pre>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Close
            </button>
            {result.whispers && result.whispers.length > 0 && (
              <button
                onClick={() => fetchNearbyWhispers(result.location!)}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                🔄 Refresh
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
