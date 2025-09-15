"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import Notes from '../components/Notes';
import StatsPanel from '../components/StatsPanel';
import { useAuth } from '../../contexts/AuthContext';
import { apiClient } from '../../lib/api';

// Dynamically import components to avoid SSR issues
const Map = dynamic(() => import('../components/Map'), { 
  ssr: false,
  loading: () => <div className="h-96 w-full bg-gray-200 rounded-lg flex items-center justify-center">Loading map...</div>
});

const CameraScanner = dynamic(() => import('../components/CameraScanner'), {
  ssr: false,
  loading: () => <div>Loading camera...</div>
});

const ScanDiscovery = dynamic(() => import('../components/ScanDiscovery'), {
  ssr: false,
  loading: () => <div>Processing scan...</div>
});

const QRGenerator = dynamic(() => import('../components/QRGenerator'), {
  ssr: false,
  loading: () => <div>Generating QR code...</div>
});

interface Note {
  id: string;
  content: string;
  lat: number;
  lng: number;
  likes: number;
  createdAt: string;
}

export default function WhispersPage() {
  const { 
    user, 
    isAuthenticated, 
    logout, 
    location, 
    locationLoading, 
    locationError, 
    requestLocation 
  } = useAuth();
  
  const [notes, setNotes] = useState<Note[]>([]);
  const [notesLoading, setNotesLoading] = useState(false);
  const [showMap, setShowMap] = useState(true);
  const [radius, setRadius] = useState(1000); // Default 1km radius
  const [newNote, setNewNote] = useState('');
  const [isCreatingNote, setIsCreatingNote] = useState(false);
  
  // Camera scanner states
  const [showScanner, setShowScanner] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [scanLocation, setScanLocation] = useState<{ lat: number; lng: number } | null>(null);
  
  // QR generator states
  const [showQRGenerator, setShowQRGenerator] = useState(false);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  // Load notes based on location
  useEffect(() => {
    const loadLocationNotes = async () => {
      if (!location) return;
      
      setNotesLoading(true);
      try {
        // Get notes with location filter from backend
        const response = await apiClient.getNotes(50, 0, { lat: location.lat, lng: location.lng, radius });
        
        if (response.success && Array.isArray(response.data)) {
          setNotes(response.data);
        } else {
          throw new Error('Failed to load location notes');
        }
      } catch (error) {
        console.error('Error loading location notes:', error);
        setNotes([]);
      } finally {
        setNotesLoading(false);
      }
    };

    if (location) {
      loadLocationNotes();
    }
  }, [location, radius]);

  // Load notes function for manual refresh
  const loadLocationNotes = async () => {
    if (!location) return;
    
    setNotesLoading(true);
    try {
      const response = await apiClient.getNotes(50, 0, { lat: location.lat, lng: location.lng, radius });
      
      if (response.success && Array.isArray(response.data)) {
        setNotes(response.data);
      } else {
        throw new Error('Failed to load location notes');
      }
    } catch (error) {
      console.error('Error loading location notes:', error);
      setNotes([]);
    } finally {
      setNotesLoading(false);
    }
  };

  // Calculate distance between two coordinates (Haversine formula)
  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c * 1000; // Return distance in meters
  };

  const handleCreateNote = async () => {
    if (!newNote.trim() || !location || !isAuthenticated || !user) return;
    
    setIsCreatingNote(true);
    try {
      const response = await apiClient.createNote(
        newNote.trim(),
        location.lat,
        location.lng,
        user.id
      );
      
      if (response.success) {
        setNewNote('');
        await loadLocationNotes(); // Reload notes
      }
    } catch (error) {
      console.error('Failed to create note:', error);
    } finally {
      setIsCreatingNote(false);
    }
  };

  const handleMapLocationClick = (lat: number, lng: number) => {
    // Option to create note at clicked location
    console.log('Clicked location:', lat, lng);
  };

  const handleScanSuccess = (result: string, scanLoc?: { lat: number; lng: number }) => {
    setScanResult(result);
    setScanLocation(scanLoc || location);
    setShowScanner(false);
  };

  const handleScanError = (error: string) => {
    console.error('Scan error:', error);
    alert(`Scan error: ${error}`);
  };

  const handleCreateNoteFromScan = async (content: string, loc: { lat: number; lng: number }) => {
    if (!isAuthenticated || !user) return;
    
    setIsCreatingNote(true);
    try {
      const response = await apiClient.createNote(
        content,
        loc.lat,
        loc.lng,
        user.id
      );
      
      if (response.success) {
        await loadLocationNotes(); // Reload notes
        setScanResult(null); // Close scan discovery
      }
    } catch (error) {
      console.error('Failed to create note from scan:', error);
    } finally {
      setIsCreatingNote(false);
    }
  };

  const generateNoteQR = (note: Note) => {
    const baseUrl = window.location.origin;
    const qrData = `${baseUrl}/whispers?lat=${note.lat}&lng=${note.lng}&noteId=${note.id}`;
    return qrData;
  };

  const generateLocationQR = () => {
    if (!location) return '';
    const baseUrl = window.location.origin;
    return `${baseUrl}/whispers?lat=${location.lat}&lng=${location.lng}&scan=location`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-3">
                <div className="size-8 rounded-xl bg-rose-500 flex items-center justify-center shadow-sm">
                  <div className="size-4 rounded-full bg-white/95" />
                </div>
                <span className="text-xl font-semibold text-rose-600">Whisper Walls</span>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              {isAuthenticated ? (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-600">
                    Welcome, {user?.nickname || 'Anonymous User'}
                  </span>
                  <button 
                    onClick={logout}
                    className="px-3 py-1 text-sm text-gray-600 hover:text-gray-900"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link 
                  href="/auth/login"
                  className="px-4 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600"
                >
                  Create Identity
                </Link>
              )}
              
              {/* Discovery Button */}
              {isAuthenticated && (
                <Link
                  href="/discovery"
                  className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 flex items-center gap-2"
                >
                  💕 Discovery
                </Link>
              )}
              
              {/* Camera Scanner Button */}
              <button
                onClick={() => setShowScanner(true)}
                className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 flex items-center gap-2"
              >
                📱 Scan
              </button>
              
              {/* QR Generator Button */}
              {location && (
                <button
                  onClick={() => setShowQRGenerator(true)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2"
                >
                  📱 QR
                </button>
              )}
              
              <Link 
                href="/"
                className="px-4 py-2 text-gray-600 hover:text-gray-900"
              >
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Location Status */}
        <div className="mb-8">
          {locationLoading ? (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
                <span className="text-blue-800">Getting your location...</span>
              </div>
            </div>
          ) : locationError ? (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-yellow-800 mb-2">⚠️ {locationError}</p>
              <button 
                onClick={requestLocation}
                className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700"
              >
                Try Again
              </button>
            </div>
          ) : location ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <p className="text-green-800">
                  ✅ Location found: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                </p>
                <div className="flex items-center gap-4">
                  <label className="text-sm text-green-700">
                    Discovery radius:
                    <select 
                      value={radius} 
                      onChange={(e) => setRadius(Number(e.target.value))}
                      className="ml-2 px-2 py-1 border border-green-300 rounded"
                    >
                      <option value={100}>100m</option>
                      <option value={500}>500m</option>
                      <option value={1000}>1km</option>
                      <option value={2000}>2km</option>
                      <option value={5000}>5km</option>
                      <option value={10000}>10km</option>
                    </select>
                  </label>
                  <button
                    onClick={() => setShowMap(!showMap)}
                    className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                  >
                    {showMap ? 'Hide Map' : 'Show Map'}
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Create Note Section */}
        {isAuthenticated && location && (
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">Create a Whisper at Your Location</h2>
            <div className="space-y-4">
              <textarea
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Share your thoughts anonymously..."
                className="w-full h-32 p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                maxLength={500}
              />
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  {newNote.length}/500 characters
                </span>
                <button
                  onClick={handleCreateNote}
                  disabled={!newNote.trim() || isCreatingNote}
                  className="px-6 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCreatingNote ? 'Creating...' : 'Post Whisper'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Map Section */}
        {location && showMap && (
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Whispers Near You</h2>
              <span className="text-sm text-gray-600">
                {notes.length} whisper(s) within {radius < 1000 ? `${radius}m` : `${radius/1000}km`}
              </span>
            </div>
            <Map
              center={[location.lat, location.lng]}
              zoom={radius <= 1000 ? 16 : radius <= 2000 ? 15 : 14}
              notes={notes}
              userLocation={location}
              onLocationClick={handleMapLocationClick}
              radius={radius}
              className="h-96 w-full rounded-lg"
            />
          </div>
        )}

        {/* Stats Panel */}
        <div className="mb-8">
          <StatsPanel />
        </div>

        {/* Notes Section */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">
              {location ? 'Nearby Whispers' : 'Recent Whispers'}
            </h2>
            {location && (
              <button
                onClick={loadLocationNotes}
                disabled={notesLoading}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
              >
                {notesLoading ? 'Loading...' : 'Refresh'}
              </button>
            )}
          </div>
          
          {notesLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-500 mx-auto"></div>
              <p className="text-gray-600 mt-2">Loading whispers...</p>
            </div>
          ) : location ? (
            <div className="space-y-4">
              {notes.length > 0 ? (
                notes.map((note) => (
                  <div key={note.id} className="border border-gray-200 rounded-lg p-4">
                    <p className="text-gray-800 mb-2">{note.content}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{new Date(note.createdAt).toLocaleDateString()}</span>
                      <div className="flex items-center gap-4">
                        <span>
                          {Math.round(calculateDistance(location.lat, location.lng, note.lat, note.lng))}m away
                        </span>
                        <span>❤️ {note.likes}</span>
                        <button
                          onClick={() => setSelectedNote(note)}
                          className="text-blue-500 hover:text-blue-700 text-xs"
                        >
                          📱 QR
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-600 py-8">
                  No whispers found within {radius < 1000 ? `${radius}m` : `${radius/1000}km`} of your location.
                  {isAuthenticated && ' Be the first to leave a whisper here!'}
                </p>
              )}
            </div>
          ) : (
            <Notes />
          )}
        </div>
      </main>

      {/* Camera Scanner */}
      {showScanner && (
        <CameraScanner
          isActive={showScanner}
          currentLocation={location}
          onScanSuccess={handleScanSuccess}
          onError={handleScanError}
          onClose={() => setShowScanner(false)}
        />
      )}

      {/* Scan Discovery */}
      {scanResult && (
        <ScanDiscovery
          scanData={scanResult}
          location={scanLocation || undefined}
          onClose={() => setScanResult(null)}
          onCreateWhisper={handleCreateNoteFromScan}
        />
      )}

      {/* QR Generator Modal */}
      {showQRGenerator && location && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">📱 Location QR Code</h3>
              <button
                onClick={() => setShowQRGenerator(false)}
                className="text-gray-600 hover:text-gray-900"
              >
                ✕
              </button>
            </div>
            <QRGenerator
              data={generateLocationQR()}
              title="Scan to Discover Whispers Here"
              description="Share this QR code so others can discover whispers at your location"
              size={250}
            />
            <button
              onClick={() => setShowQRGenerator(false)}
              className="w-full mt-4 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Individual Note QR Generator */}
      {selectedNote && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">📱 Whisper QR Code</h3>
              <button
                onClick={() => setSelectedNote(null)}
                className="text-gray-600 hover:text-gray-900"
              >
                ✕
              </button>
            </div>
            <div className="mb-4 p-3 bg-gray-50 rounded border-l-4 border-rose-500">
              <p className="text-sm text-gray-700">{selectedNote.content}</p>
            </div>
            <QRGenerator
              data={generateNoteQR(selectedNote)}
              title="Whisper QR Code"
              description="Scan to view this specific whisper and its location"
              size={200}
            />
            <button
              onClick={() => setSelectedNote(null)}
              className="w-full mt-4 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
