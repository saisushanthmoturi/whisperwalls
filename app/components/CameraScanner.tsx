"use client";

import React, { useRef, useCallback, useState, useEffect } from 'react';
import Webcam from 'react-webcam';
import { Html5QrcodeScanner, Html5QrcodeScannerState } from 'html5-qrcode';

interface CameraScannerProps {
  onScanSuccess: (result: string, location?: { lat: number; lng: number }) => void;
  onError?: (error: string) => void;
  onClose: () => void;
  isActive: boolean;
  currentLocation?: { lat: number; lng: number } | null;
}

export default function CameraScanner({ 
  onScanSuccess, 
  onError, 
  onClose, 
  isActive,
  currentLocation 
}: CameraScannerProps) {
  const webcamRef = useRef<Webcam>(null);
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);
  const [scanMode, setScanMode] = useState<'qr' | 'visual'>('qr');
  const [lastScanTime, setLastScanTime] = useState(0);

  // Initialize QR scanner
  useEffect(() => {
    if (isActive && scanMode === 'qr') {
      const scanner = new Html5QrcodeScanner(
        "qr-reader",
        { 
          fps: 10,
          qrbox: { width: 250, height: 250 },
          aspectRatio: 1.0,
        },
        false
      );

      scanner.render(
        (decodedText: string) => {
          const now = Date.now();
          if (now - lastScanTime > 2000) { // Prevent rapid scanning
            setLastScanTime(now);
            onScanSuccess(decodedText, currentLocation || undefined);
            scanner.clear();
          }
        },
        (error: string) => {
          // Ignore common scanning errors
          if (!error.includes('No QR code found')) {
            onError?.(error);
          }
        }
      );

      scannerRef.current = scanner;

      return () => {
        if (scannerRef.current?.getState() === Html5QrcodeScannerState.SCANNING) {
          scannerRef.current.clear();
        }
      };
    }
  }, [isActive, scanMode, onScanSuccess, onError, currentLocation, lastScanTime]);

  // Capture and analyze photo for visual scanning
  const capturePhoto = useCallback(() => {
    if (!webcamRef.current) return;

    const imageSrc = webcamRef.current.getScreenshot();
    if (imageSrc && currentLocation) {
      // For demo purposes, we'll generate a location-based discovery
      const discoveryId = `visual_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      onScanSuccess(discoveryId, currentLocation);
    }
  }, [currentLocation, onScanSuccess]);

  // Generate location-based discovery prompt
  const generateLocationPrompt = useCallback(() => {
    if (!currentLocation) return;
    
    const prompts = [
      "Discover whispers at this exact location",
      "Find hidden messages nearby",
      "Scan for location-specific content",
      "Explore anonymous thoughts here",
      "Unlock local whispers"
    ];
    
    const locationId = `location_${currentLocation.lat.toFixed(4)}_${currentLocation.lng.toFixed(4)}`;
    
    onScanSuccess(locationId, currentLocation);
  }, [currentLocation, onScanSuccess]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex flex-col">
      {/* Header */}
      <div className="bg-white p-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">📱 Whisper Scanner</h2>
        <button
          onClick={onClose}
          className="text-gray-600 hover:text-gray-900 text-xl"
        >
          ✕
        </button>
      </div>

      {/* Mode Selector */}
      <div className="bg-gray-100 p-3 flex justify-center gap-2">
        <button
          onClick={() => setScanMode('qr')}
          className={`px-4 py-2 rounded-lg font-medium ${
            scanMode === 'qr' 
              ? 'bg-rose-500 text-white' 
              : 'bg-white text-gray-700 border'
          }`}
        >
          📱 QR Code
        </button>
        <button
          onClick={() => setScanMode('visual')}
          className={`px-4 py-2 rounded-lg font-medium ${
            scanMode === 'visual' 
              ? 'bg-rose-500 text-white' 
              : 'bg-white text-gray-700 border'
          }`}
        >
          📸 Visual Scan
        </button>
      </div>

      {/* Scanner Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        {scanMode === 'qr' ? (
          <div className="w-full max-w-sm">
            <div className="bg-white rounded-lg p-4 mb-4">
              <p className="text-center text-gray-700 mb-2">
                🔍 Scan QR codes to discover whispers, locations, or special content
              </p>
            </div>
            <div id="qr-reader" className="w-full"></div>
          </div>
        ) : (
          <div className="w-full max-w-md">
            <div className="bg-white rounded-lg p-4 mb-4">
              <p className="text-center text-gray-700 mb-2">
                📸 Point your camera at objects, places, or scenes to discover related whispers
              </p>
            </div>
            
            <div className="relative">
              <Webcam
                ref={webcamRef}
                audio={false}
                screenshotFormat="image/jpeg"
                className="w-full rounded-lg"
                videoConstraints={{
                  width: 480,
                  height: 360,
                  facingMode: "environment" // Use back camera on mobile
                }}
              />
              
              {/* Scanning Overlay */}
              <div className="absolute inset-0 border-4 border-dashed border-rose-400 rounded-lg flex items-center justify-center">
                <div className="bg-black bg-opacity-50 text-white px-3 py-1 rounded">
                  Point at an object
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 space-y-2">
              <button
                onClick={capturePhoto}
                className="w-full bg-rose-500 text-white py-3 px-4 rounded-lg font-semibold hover:bg-rose-600"
              >
                📸 Scan Object
              </button>
              
              <button
                onClick={generateLocationPrompt}
                disabled={!currentLocation}
                className="w-full bg-blue-500 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-600 disabled:opacity-50"
              >
                📍 Scan Location
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Instructions */}
      <div className="bg-gray-800 text-white p-4">
        <div className="max-w-md mx-auto">
          <h3 className="font-semibold mb-2">How to use:</h3>
          <ul className="text-sm space-y-1">
            <li>• <strong>QR Mode:</strong> Scan QR codes for instant whisper discovery</li>
            <li>• <strong>Visual Mode:</strong> Point camera at objects/locations</li>
            <li>• <strong>Location Scan:</strong> Discover whispers at your exact spot</li>
            <li>• Allow camera access for the best experience</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
