"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../contexts/AuthContext';

export default function LoginPage() {
  const [nickname, setNickname] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login, requestLocation, location, locationLoading, locationError } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const success = await login(nickname || undefined);
      if (success) {
        router.push('/whispers');
      } else {
        setError('Failed to create anonymous identity. Please try again.');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAnonymousLogin = async () => {
    setLoading(true);
    setError('');

    try {
      const success = await login();
      if (success) {
        router.push('/whispers');
      } else {
        setError('Failed to create anonymous identity. Please try again.');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-blue-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-6">
            <div className="size-10 rounded-xl bg-rose-500 flex items-center justify-center shadow-sm">
              <div className="size-5 rounded-full bg-white/95" />
            </div>
            <span className="text-2xl font-semibold text-rose-600">Whisper Walls</span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Your Identity</h1>
          <p className="text-gray-600">Choose how you want to appear in the whisper world</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="nickname" className="block text-sm font-medium text-gray-700 mb-2">
                Nickname (Optional)
              </label>
              <input
                type="text"
                id="nickname"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Enter a nickname or leave blank for complete anonymity"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                maxLength={50}
              />
              <p className="text-xs text-gray-500 mt-1">
                Your nickname is optional and can be changed later
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            )}

            {/* Location Permission Section */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-sm font-medium text-blue-900 mb-2">📍 Location Access</h3>
              {locationLoading ? (
                <div className="flex items-center gap-2 text-blue-800 text-sm">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                  Getting your location...
                </div>
              ) : locationError ? (
                <div className="text-sm">
                  <p className="text-yellow-700 mb-2">⚠️ {locationError}</p>
                  <button 
                    onClick={requestLocation}
                    className="px-3 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700"
                  >
                    Allow Location Access
                  </button>
                </div>
              ) : location ? (
                <p className="text-green-700 text-sm">
                  ✅ Location access granted - you can discover nearby whispers!
                </p>
              ) : (
                <div className="text-sm">
                  <p className="text-blue-800 mb-2">
                    Enable location access to discover whispers near you and create location-based messages.
                  </p>
                  <button 
                    onClick={requestLocation}
                    className="px-3 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700"
                  >
                    Enable Location
                  </button>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-rose-500 text-white py-3 px-4 rounded-lg font-semibold hover:bg-rose-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Creating Identity...' : 'Create Identity'}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">or</span>
            </div>
          </div>

          {/* Anonymous Login */}
          <button
            onClick={handleAnonymousLogin}
            disabled={loading}
            className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:bg-gray-200 disabled:bg-gray-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Creating...' : 'Continue Completely Anonymous'}
          </button>

          {/* Info */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="text-sm font-semibold text-blue-900 mb-2">Why do we need this?</h3>
            <ul className="text-xs text-blue-800 space-y-1">
              <li>• Track your own whispers and likes</li>
              <li>• Prevent spam and maintain quality</li>
              <li>• No personal information required</li>
              <li>• Completely anonymous and private</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <Link href="/" className="text-sm text-gray-500 hover:text-gray-700">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
