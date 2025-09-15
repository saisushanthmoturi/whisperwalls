"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function FeaturesPage() {
  const [activeSection, setActiveSection] = useState('overview');

  const features = [
    {
      icon: "💕",
      title: "Anonymous Discovery & Chat",
      description: "Swipe through whispers to find connections, match with others, and chat anonymously while protecting your identity.",
      color: "bg-pink-50 text-pink-600"
    },
    {
      icon: "📍",
      title: "Location-Based Messages",
      description: "Leave anonymous notes tied to real-world locations for others to discover.",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: "🔒",
      title: "Complete Anonymity", 
      description: "Share your thoughts without revealing your identity. Pure anonymous expression.",
      color: "bg-green-50 text-green-600"
    },
    {
      icon: "�",
      title: "Smart Camera Scanning",
      description: "Scan QR codes and objects to discover hidden whispers and location-based content.",
      color: "bg-purple-50 text-purple-600"
    },
    {
      icon: "�💫",
      title: "Serendipitous Discovery",
      description: "Find unexpected connections and moments through location-based exploration.",
      color: "bg-purple-50 text-purple-600"
    },
    {
      icon: "❤️",
      title: "Community Engagement",
      description: "Like and interact with whispers while maintaining complete privacy.",
      color: "bg-rose-50 text-rose-600"
    },
    {
      icon: "🌍",
      title: "Global Network",
      description: "Connect with people worldwide through shared physical spaces.",
      color: "bg-indigo-50 text-indigo-600"
    },
    {
      icon: "�",
      title: "Mobile-First Design",
      description: "Optimized for mobile devices with intuitive touch interactions.",
      color: "bg-amber-50 text-amber-600"
    }
  ];

  const navigationSections = [
    { id: 'overview', title: 'Overview', icon: '🏠' },
    { id: 'discovery', title: 'Anonymous Discovery', icon: '💕' },
    { id: 'scanning', title: 'Camera Scanning', icon: '📱' },
    { id: 'mapping', title: 'Map Features', icon: '🗺️' },
    { id: 'privacy', title: 'Privacy & Security', icon: '🔐' },
    { id: 'community', title: 'Community', icon: '👥' },
    { id: 'technical', title: 'Technical Details', icon: '⚙️' }
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div>
            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {features.map((feature, index) => (
                <div key={index} className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${feature.color} text-2xl mb-4`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>

            {/* How It Works Section */}
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                How It Works
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">📍</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">1. Share Your Location</h3>
                  <p className="text-gray-600">Allow location access to tie your whispers to real places</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">✍️</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">2. Write Your Whisper</h3>
                  <p className="text-gray-600">Create anonymous messages up to 500 characters</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🔍</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">3. Discover & Connect</h3>
                  <p className="text-gray-600">Explore whispers left by others in different locations</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'discovery':
        return (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">💕 Anonymous Discovery & Connection</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-pink-600">💝 Swipe & Match</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Swipe through anonymous whispers in your area</li>
                    <li>• Like whispers that resonate with you</li>
                    <li>• Get matched when both users like each other&apos;s content</li>
                    <li>• Beautiful card-based interface with smooth animations</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-purple-600">💬 Anonymous Chat</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Chat with matches while staying completely anonymous</li>
                    <li>• Real-time messaging with delivery confirmations</li>
                    <li>• Each user gets a unique anonymous identity per chat</li>
                    <li>• Option to reveal your real identity when ready</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-rose-600">🎭 Identity Protection</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Complete anonymity until you choose to reveal</li>
                    <li>• Anonymous usernames generated for each conversation</li>
                    <li>• No personal information shared without consent</li>
                    <li>• Safe space for authentic expression</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-indigo-600">🌟 Smart Features</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Location-based discovery of nearby whispers</li>
                    <li>• Match notifications and chat management</li>
                    <li>• Activity tracking and connection statistics</li>
                    <li>• Privacy-first design with encryption</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-semibold mb-4 text-purple-900">💕 How Discovery Works</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white p-4 rounded border-l-4 border-pink-500 text-center">
                    <div className="text-2xl mb-2">1️⃣</div>
                    <h4 className="font-semibold text-pink-700 mb-2">Browse Whispers</h4>
                    <p className="text-gray-600">Swipe through anonymous whispers from users in your area</p>
                  </div>
                  <div className="bg-white p-4 rounded border-l-4 border-purple-500 text-center">
                    <div className="text-2xl mb-2">2️⃣</div>
                    <h4 className="font-semibold text-purple-700 mb-2">Like & Match</h4>
                    <p className="text-gray-600">Like whispers you connect with. If they like yours back, it&apos;s a match!</p>
                  </div>
                  <div className="bg-white p-4 rounded border-l-4 border-rose-500 text-center">
                    <div className="text-2xl mb-2">3️⃣</div>
                    <h4 className="font-semibold text-rose-700 mb-2">Anonymous Chat</h4>
                    <p className="text-gray-600">Start chatting while keeping your identity completely private</p>
                  </div>
                  <div className="bg-white p-4 rounded border-l-4 border-indigo-500 text-center">
                    <div className="text-2xl mb-2">4️⃣</div>
                    <h4 className="font-semibold text-indigo-700 mb-2">Reveal When Ready</h4>
                    <p className="text-gray-600">Choose to reveal your identity when you feel comfortable</p>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-yellow-800 mb-3 flex items-center">
                  <span className="mr-2">🔒</span>
                  Privacy & Safety
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-yellow-700">
                  <div>
                    <h4 className="font-semibold mb-2">🛡️ Your Safety First</h4>
                    <ul className="space-y-1">
                      <li>• No real names or photos required</li>
                      <li>• Block and report functionality</li>
                      <li>• Secure, encrypted messaging</li>
                      <li>• Complete control over identity reveal</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">🎭 Anonymous by Design</h4>
                    <ul className="space-y-1">
                      <li>• Generated anonymous names for each chat</li>
                      <li>• No personal data shared without consent</li>
                      <li>• Location data used only for matching</li>
                      <li>• Optional identity verification for safety</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'scanning':
        return (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">📱 Smart Camera Scanning</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-purple-600">📷 QR Code Scanning</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Instant QR code recognition and processing</li>
                    <li>• Discover whispers linked to QR codes</li>
                    <li>• Share location-based content via QR</li>
                    <li>• Cross-platform QR code compatibility</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-blue-600">🔍 Visual Object Scanning</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Point camera at objects for contextual discovery</li>
                    <li>• Location-aware scanning for relevant content</li>
                    <li>• Object recognition for whisper associations</li>
                    <li>• Real-time visual analysis and feedback</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-green-600">📍 Location Scanning</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Scan your exact location for hidden whispers</li>
                    <li>• Generate location-specific QR codes</li>
                    <li>• Discover place-based anonymous messages</li>
                    <li>• Share your location discoveries with others</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-rose-600">🚀 Advanced Features</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Multiple scanning modes in one interface</li>
                    <li>• Auto-detection of scan content type</li>
                    <li>• History of scanned discoveries</li>
                    <li>• Seamless integration with whisper creation</li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-purple-900">🌟 Scanning Use Cases</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="bg-white p-4 rounded border-l-4 border-purple-500">
                    <h4 className="font-semibold text-purple-700 mb-2">📱 QR Discovery</h4>
                    <p className="text-gray-600">Scan QR codes found in public spaces, on posters, or shared by friends to unlock hidden whispers and location-based content.</p>
                  </div>
                  <div className="bg-white p-4 rounded border-l-4 border-blue-500">
                    <h4 className="font-semibold text-blue-700 mb-2">🎯 Object Context</h4>
                    <p className="text-gray-600">Point your camera at landmarks, artworks, or everyday objects to discover whispers left by others at those exact spots.</p>
                  </div>
                  <div className="bg-white p-4 rounded border-l-4 border-green-500">
                    <h4 className="font-semibold text-green-700 mb-2">📍 Location Unlock</h4>
                    <p className="text-gray-600">Use location scanning to reveal whispers hidden at your current position and share your own location discoveries.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'mapping':
        return (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Interactive Map Features</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-blue-600">🗺️ Real-time Location Mapping</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Interactive map interface using OpenStreetMap</li>
                    <li>• Precise GPS location tracking</li>
                    <li>• Customizable radius for discovering whispers</li>
                    <li>• Real-time updates as you move</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-green-600">📍 Location-Based Discovery</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Whispers appear within your location radius</li>
                    <li>• Cluster markers for high-density areas</li>
                    <li>• Distance-based relevance scoring</li>
                    <li>• Historical location data preservation</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-purple-600">🎯 Smart Location Filtering</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Adjustable discovery radius (100m - 10km)</li>
                    <li>• Location-based whisper categories</li>
                    <li>• Popular spots highlighting</li>
                    <li>• Offline location caching</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-rose-600">🔄 Dynamic Updates</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Live whisper notifications in your area</li>
                    <li>• Background location updates</li>
                    <li>• Seamless map rendering</li>
                    <li>• Cross-platform synchronization</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );

      case 'privacy':
        return (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Privacy & Security</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-green-600">🔒 Anonymous by Design</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• No personal information required</li>
                    <li>• Temporary user identifiers</li>
                    <li>• No tracking across sessions</li>
                    <li>• Auto-generated anonymous nicknames</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-blue-600">🛡️ Location Privacy</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Approximate location storage (±50m)</li>
                    <li>• No precise GPS coordinates saved</li>
                    <li>• Location data encrypted in transit</li>
                    <li>• Optional location sharing</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-purple-600">🔐 Data Protection</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• End-to-end encryption for messages</li>
                    <li>• Automatic data expiration</li>
                    <li>• No message content analysis</li>
                    <li>• GDPR compliant design</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-rose-600">⚡ Quick Controls</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• One-click location disable</li>
                    <li>• Instant message deletion</li>
                    <li>• Privacy mode toggle</li>
                    <li>• Anonymous reporting system</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );

      case 'community':
        return (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Community Features</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-rose-600">❤️ Engagement</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Anonymous liking system</li>
                    <li>• Trending whispers discovery</li>
                    <li>• Community hotspot identification</li>
                    <li>• Popular location highlighting</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-blue-600">🌍 Global Connection</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Worldwide whisper network</li>
                    <li>• Cross-cultural communication</li>
                    <li>• Language-agnostic sharing</li>
                    <li>• Global community stats</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-green-600">🔍 Discovery</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Serendipitous content finding</li>
                    <li>• Location-based recommendations</li>
                    <li>• Time-based whisper filtering</li>
                    <li>• Mood-based categorization</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-purple-600">🛡️ Moderation</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Community-driven reporting</li>
                    <li>• Automated content filtering</li>
                    <li>• Spam prevention systems</li>
                    <li>• Positive interaction rewards</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );

      case 'technical':
        return (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Technical Implementation</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-blue-600">🏗️ Architecture</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Next.js React framework</li>
                    <li>• Real-time WebSocket connections</li>
                    <li>• Progressive Web App (PWA) support</li>
                    <li>• Responsive mobile-first design</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-green-600">🗺️ Map Integration</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• React Leaflet mapping library</li>
                    <li>• OpenStreetMap tile services</li>
                    <li>• Custom marker clustering</li>
                    <li>• Offline map caching</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-purple-600">🔄 Performance</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Lazy loading for optimal speed</li>
                    <li>• Efficient location-based queries</li>
                    <li>• Optimized bundle size</li>
                    <li>• Client-side caching strategies</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-rose-600">📱 Mobile Features</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>• Native GPS integration</li>
                    <li>• Touch-optimized interactions</li>
                    <li>• Background location updates</li>
                    <li>• Push notification support</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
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
            <nav className="flex items-center gap-6">
              <Link href="/explore" className="text-gray-600 hover:text-gray-900">
                Explore
              </Link>
              <Link href="/whispers" className="text-gray-600 hover:text-gray-900">
                Whispers
              </Link>
              <Link href="/features" className="text-rose-600 font-semibold border-b-2 border-rose-600">
                Features
              </Link>
              <Link href="/auth/login" className="px-4 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600">
                Login
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Features that <span className="text-rose-600">Connect</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Discover the powerful features that make Whisper Walls a unique platform for anonymous, location-based communication.
          </p>
          
          {/* Navigation Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {navigationSections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                  activeSection === section.id
                    ? 'bg-rose-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <span>{section.icon}</span>
                {section.title}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Content Based on Active Section */}
        {renderContent()}

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Ready to Start Whispering?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join thousands of people sharing anonymous thoughts and discoveries.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link 
              href="/whispers"
              className="px-8 py-3 bg-rose-500 text-white font-semibold rounded-lg hover:bg-rose-600 transition-colors"
            >
              Start Exploring
            </Link>
            <Link 
              href="/explore"
              className="px-8 py-3 border-2 border-rose-500 text-rose-500 font-semibold rounded-lg hover:bg-rose-50 transition-colors"
            >
              Browse Whispers
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
