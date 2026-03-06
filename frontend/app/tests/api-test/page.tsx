'use client'

import { useState } from 'react'
import Link from 'next/link'
import { api } from '@/lib/api'

export default function ApiTestPage() {
  const [status, setStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [details, setDetails] = useState<any>(null)

  const testConnection = async () => {
    try {
      setStatus('testing')
      setMessage('Testing connection...')

      // Test Laravel backend health endpoint (you'll need to create this)
      const response = await api.get('/api/health')

      setStatus('success')
      setMessage('Successfully connected to Laravel backend!')
      setDetails(response)
    } catch (error: any) {
      setStatus('error')
      setMessage('Failed to connect to Laravel backend')
      setDetails({
        error: error.message,
        suggestion: 'Make sure Laravel server is running on http://localhost:8080'
      })
    }
  }

  const testExpressServer = async () => {
    try {
      setStatus('testing')
      setMessage('Testing Express server...')

      // Test Express custom endpoint
      const response = await fetch('/api/health')
      const data = await response.json()

      setStatus('success')
      setMessage('Express server is running!')
      setDetails(data)
    } catch (error: any) {
      setStatus('error')
      setMessage('Failed to connect to Express server')
      setDetails({ error: error.message })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="text-blue-600 dark:text-blue-400 hover:underline mb-4 inline-block"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            API Connection Test
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Test the connection between your Next.js frontend and Laravel backend
          </p>
        </div>

        {/* Test Buttons */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Run Tests
          </h2>
          <div className="grid gap-4">
            <button
              onClick={testExpressServer}
              disabled={status === 'testing'}
              className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
            >
              Test Express Server
            </button>
            <button
              onClick={testConnection}
              disabled={status === 'testing'}
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
            >
              Test Laravel Backend
            </button>
          </div>
        </div>

        {/* Results */}
        {status !== 'idle' && (
          <div className={`rounded-lg shadow-lg p-6 ${
            status === 'success' 
              ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' 
              : status === 'error'
              ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
              : 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800'
          }`}>
            <h3 className={`text-lg font-bold mb-2 ${
              status === 'success' 
                ? 'text-green-900 dark:text-green-100' 
                : status === 'error'
                ? 'text-red-900 dark:text-red-100'
                : 'text-blue-900 dark:text-blue-100'
            }`}>
              {status === 'testing' ? 'Testing...' : 'Result'}
            </h3>
            <p className={`mb-4 ${
              status === 'success' 
                ? 'text-green-800 dark:text-green-200' 
                : status === 'error'
                ? 'text-red-800 dark:text-red-200'
                : 'text-blue-800 dark:text-blue-200'
            }`}>
              {message}
            </p>

            {details && (
              <div className="bg-white dark:bg-gray-800 rounded p-4 mt-4">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Details:
                </h4>
                <pre className="text-sm text-gray-700 dark:text-gray-300 overflow-x-auto">
                  {JSON.stringify(details, null, 2)}
                </pre>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
