"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useAuth } from '../../contexts/AuthContext';

// Dynamically import components to avoid SSR issues
const CameraScanner = dynamic(() => import('../components/CameraScanner'), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading camera scanner...</p>
      </div>
    </div>
  )
});

const ScanDiscovery = dynamic(() => import('../components/ScanDiscovery'), {
  ssr: false,
  loading: () => <div>Processing scan...</div>
});

export default function ScannerPage() {
  const { location, isAuthenticated } = useAuth();
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [scanLocation, setScanLocation] = useState<{ lat: number; lng: number } | null>(null);

  const handleScanSuccess = (result: string, scanLoc?: { lat: number; lng: number }) => {
    setScanResult(result);
    setScanLocation(scanLoc || location);
  };

  const handleScanError = (error: string) => {
    console.error('Scan error:', error);
    alert(`Scan error: ${error}`);
  };

  const handleCreateNoteFromScan = async (content: string, loc: { lat: number; lng: number }) => {
    // This would integrate with the note creation API
    console.log('Creating note from scan:', content, loc);
    // Close scan discovery after creating note
    setScanResult(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="size-8 rounded-xl bg-rose-500 flex items-center justify-center shadow-sm">
                <div className="size-4 rounded-full bg-white/95" />
              </div>
              <span className="text-xl font-semibold text-rose-600">Whisper Walls</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link 
                href="/whispers"
                className="px-4 py-2 text-gray-600 hover:text-gray-900"
              >
                ← Back to Whispers
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Location Status */}
        {!location && (
          <div className="bg-yellow-50 border-b border-yellow-200 p-4">
            <div className="max-w-6xl mx-auto">
              <p className="text-yellow-800 text-center">
                ⚠️ Location access needed for best scanning experience. 
                <Link href="/auth/login" className="text-yellow-600 underline ml-1">
                  Enable location access
                </Link>
              </p>
            </div>
          </div>
        )}

        {/* Camera Scanner */}
        <CameraScanner
          isActive={true}
          currentLocation={location}
          onScanSuccess={handleScanSuccess}
          onError={handleScanError}
          onClose={() => window.history.back()}
        />

        {/* Scan Discovery Modal */}
        {scanResult && (
          <ScanDiscovery
            scanData={scanResult}
            location={scanLocation || undefined}
            onClose={() => setScanResult(null)}
            onCreateWhisper={isAuthenticated ? handleCreateNoteFromScan : undefined}
          />
        )}
      </main>
    </div>
  );
}
