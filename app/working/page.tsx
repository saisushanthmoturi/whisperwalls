"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { apiClient } from '../../lib/api';

interface ApiTest {
  name: string;
  endpoint: string;
  test: () => Promise<{ success: boolean; data?: unknown; error?: string }>;
  result?: { success: boolean; data?: unknown; error?: string };
  status?: 'pending' | 'running' | 'passed' | 'failed';
  error?: string;
}

export default function WorkingPage() {
  const [backendStatus, setBackendStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [apiTests, setApiTests] = useState<ApiTest[]>([]);

  const checkBackend = async () => {
    const tests = [
      {
        name: 'Health Check',
        endpoint: '/health',
        test: async () => {
          const response = await apiClient.health();
          return { success: true, data: response };
        }
      },
      {
        name: 'Get Notes',
        endpoint: '/api/notes',
        test: async () => {
          const response = await apiClient.getNotes(5);
          return { success: response.success, data: `${response.data.length} notes found` };
        }
      },
      {
        name: 'Get Statistics',
        endpoint: '/api/stats',
        test: async () => {
          const response = await apiClient.getStats();
          return { success: response.success, data: response.data };
        }
      },
      {
        name: 'Create Test Note',
        endpoint: '/api/notes (POST)',
        test: async () => {
          const response = await apiClient.createNote(
            'Test note from working page',
            37.7749,
            -122.4194
          );
          return { success: response.success, data: 'Note created successfully' };
        }
      }
    ];

    const results = [];
    let allPassed = true;

    for (const test of tests) {
      try {
        const result = await test.test();
        results.push({
          ...test,
          status: (result.success ? 'passed' : 'failed') as 'passed' | 'failed',
          result,
          error: result.success ? undefined : 'Test failed'
        });
      } catch (error: unknown) {
        allPassed = false;
        results.push({
          ...test,
          status: 'failed' as const,
          result: { success: false, error: 'Test failed' },
          error: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    }

    setApiTests(results);
    setBackendStatus(allPassed ? 'online' : 'offline');
  };

  useEffect(() => {
    checkBackend();
  }, []);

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
              <Link href="/working" className="text-rose-600 font-semibold border-b-2 border-rose-600">
                Working
              </Link>
              <Link href="/features" className="text-gray-600 hover:text-gray-900">
                Features
              </Link>
              <Link href="/auth/login" className="px-4 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600">
                Login
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">System Status</h1>
          <p className="text-lg text-gray-600">Real-time monitoring of backend connectivity and API endpoints</p>
        </div>

        {/* Backend Status */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Backend Status</h2>
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
              backendStatus === 'online' ? 'bg-green-100 text-green-800' :
              backendStatus === 'offline' ? 'bg-red-100 text-red-800' :
              'bg-yellow-100 text-yellow-800'
            }`}>
              <div className={`w-2 h-2 rounded-full ${
                backendStatus === 'online' ? 'bg-green-500' :
                backendStatus === 'offline' ? 'bg-red-500' :
                'bg-yellow-500'
              }`} />
              {backendStatus === 'online' ? 'Online' :
               backendStatus === 'offline' ? 'Issues Detected' :
               'Checking...'}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">3002</div>
              <div className="text-sm text-gray-600">Backend Port</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">3000</div>
              <div className="text-sm text-gray-600">Frontend Port</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">{apiTests.length}</div>
              <div className="text-sm text-gray-600">API Tests</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-rose-600">
                {apiTests.filter(t => t.status === 'passed').length}
              </div>
              <div className="text-sm text-gray-600">Tests Passed</div>
            </div>
          </div>
        </div>

        {/* API Tests */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">API Endpoint Tests</h2>
            <button 
              onClick={checkBackend}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              Run Tests Again
            </button>
          </div>

          <div className="space-y-4">
            {apiTests.map((test, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${
                      test.status === 'passed' ? 'bg-green-500' :
                      test.status === 'failed' ? 'bg-red-500' :
                      'bg-yellow-500'
                    }`} />
                    <span className="font-medium">{test.name}</span>
                    <code className="text-sm bg-gray-100 px-2 py-1 rounded">
                      {test.endpoint}
                    </code>
                  </div>
                  <span className={`text-sm font-medium ${
                    test.status === 'passed' ? 'text-green-600' :
                    test.status === 'failed' ? 'text-red-600' :
                    'text-yellow-600'
                  }`}>
                    {test.status?.toUpperCase() || 'UNKNOWN'}
                  </span>
                </div>
                
                {test.result && (
                  <div className="text-sm text-gray-600 ml-6">
                    <strong>Result:</strong> {JSON.stringify(test.result, null, 2)}
                  </div>
                )}
                
                {test.error && (
                  <div className="text-sm text-red-600 ml-6">
                    <strong>Error:</strong> {test.error}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link 
            href="/whispers"
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
          >
            <div className="text-3xl mb-2">💬</div>
            <h3 className="font-semibold mb-2">Test Whispers</h3>
            <p className="text-sm text-gray-600">Create and view whispers</p>
          </Link>
          
          <Link 
            href="/explore"
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
          >
            <div className="text-3xl mb-2">🔍</div>
            <h3 className="font-semibold mb-2">Explore Notes</h3>
            <p className="text-sm text-gray-600">Browse all whispers</p>
          </Link>
          
          <Link 
            href="/features"
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
          >
            <div className="text-3xl mb-2">⚡</div>
            <h3 className="font-semibold mb-2">View Features</h3>
            <p className="text-sm text-gray-600">Learn about capabilities</p>
          </Link>
        </div>
      </main>
    </div>
  );
}
