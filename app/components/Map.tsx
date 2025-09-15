"use client";

import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default markers
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: '/leaflet/marker-icon-2x.png',
  iconUrl: '/leaflet/marker-icon.png',
  shadowUrl: '/leaflet/marker-shadow.png',
});

interface Note {
  id: string;
  content: string;
  lat: number;
  lng: number;
  likes: number;
  createdAt: string;
}

interface MapProps {
  center?: [number, number];
  zoom?: number;
  notes?: Note[];
  userLocation?: { lat: number; lng: number } | null;
  onLocationClick?: (lat: number, lng: number) => void;
  radius?: number;
  className?: string;
}

// Component to handle map click events
function MapEventHandler({ onLocationClick }: { onLocationClick?: (lat: number, lng: number) => void }) {
  const map = useMap();

  useEffect(() => {
    if (!onLocationClick) return;

    const handleClick = (e: L.LeafletMouseEvent) => {
      onLocationClick(e.latlng.lat, e.latlng.lng);
    };

    map.on('click', handleClick);
    return () => {
      map.off('click', handleClick);
    };
  }, [map, onLocationClick]);

  return null;
}

// Component to update map view when location changes
function MapUpdater({ center, zoom = 13 }: { center?: [number, number]; zoom?: number }) {
  const map = useMap();

  useEffect(() => {
    if (center) {
      map.setView(center, zoom);
    }
  }, [map, center, zoom]);

  return null;
}

export default function Map({
  center = [37.7749, -122.4194], // Default to San Francisco
  zoom = 13,
  notes = [],
  userLocation,
  onLocationClick,
  radius = 1000, // Default 1km radius
  className = "h-96 w-full rounded-lg"
}: MapProps) {
  const mapRef = useRef<L.Map>(null);

  // Create custom icon for user location
  const userIcon = new L.Icon({
    iconUrl: '/user-location.svg',
    iconRetinaUrl: '/user-location.svg',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
  });

  // Create custom icon for whispers
  const whisperIcon = new L.Icon({
    iconUrl: '/whisper-marker.svg',
    iconRetinaUrl: '/whisper-marker.svg',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -10],
  });

  const mapCenter = userLocation ? [userLocation.lat, userLocation.lng] as [number, number] : center;

  return (
    <div className={className}>
      <MapContainer
        center={mapCenter}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {/* User location marker and radius */}
        {userLocation && (
          <>
            <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
              <Popup>
                <div className="text-center">
                  <strong>Your Location</strong>
                  <br />
                  <span className="text-sm text-gray-600">
                    Discovery radius: {radius}m
                  </span>
                </div>
              </Popup>
            </Marker>
            <Circle
              center={[userLocation.lat, userLocation.lng]}
              radius={radius}
              fillColor="#f43f5e"
              fillOpacity={0.1}
              color="#f43f5e"
              weight={2}
            />
          </>
        )}

        {/* Whisper markers */}
        {notes.map((note) => (
          <Marker
            key={note.id}
            position={[note.lat, note.lng]}
            icon={whisperIcon}
          >
            <Popup maxWidth={300}>
              <div className="p-2">
                <p className="text-sm mb-2 text-gray-800">{note.content}</p>
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>{new Date(note.createdAt).toLocaleDateString()}</span>
                  <span>❤️ {note.likes}</span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Map event handlers */}
        <MapEventHandler onLocationClick={onLocationClick} />
        <MapUpdater center={mapCenter} zoom={zoom} />
      </MapContainer>
    </div>
  );
}
