import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <header className="max-w-6xl mx-auto mb-12 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Decoupled ATS - Dashboard</h1>
        <p className="text-xl text-gray-600">Laravel 11 + React 18 Production Environment</p>
      </header>

      <main className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Laravel Section */}
        <section className="bg-white p-6 rounded-lg shadow-md border-t-4 border-red-500 transform transition hover:scale-105">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
            <span className="mr-2">🐘</span> Laravel Specialist
          </h2>
          <ul className="space-y-3">
            <li className="flex items-center text-gray-700">
              <span className="bg-green-100 text-green-600 p-1 rounded-full mr-3">✓</span>
              <span>Advanced Eloquent & Service Container</span>
            </li>
            <li className="flex items-center text-gray-700">
              <span className="bg-green-100 text-green-600 p-1 rounded-full mr-3">✓</span>
              <span>Robust Queue Processing (Redis/SQS)</span>
            </li>
            <li className="flex items-center text-gray-700">
              <span className="bg-green-100 text-green-600 p-1 rounded-full mr-3">✓</span>
              <span>Test-Driven Development (Pest)</span>
            </li>
            <li className="flex items-center text-gray-700">
              <span className="bg-green-100 text-green-600 p-1 rounded-full mr-3">✓</span>
              <span>Granular Security (Policies/Gates)</span>
            </li>
          </ul>
        </section>

        {/* React Section */}
        <section className="bg-white p-6 rounded-lg shadow-md border-t-4 border-blue-500 transform transition hover:scale-105">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
            <span className="mr-2">⚛️</span> React Production
          </h2>
          <ul className="space-y-3">
            <li className="flex items-center text-gray-700">
              <span className="bg-green-100 text-green-600 p-1 rounded-full mr-3">✓</span>
              <span>High-Performance Optimization</span>
            </li>
            <li className="flex items-center text-gray-700">
              <span className="bg-green-100 text-green-600 p-1 rounded-full mr-3">✓</span>
              <span>Scalable State Architecture (Zustand)</span>
            </li>
            <li className="flex items-center text-gray-700">
              <span className="bg-green-100 text-green-600 p-1 rounded-full mr-3">✓</span>
              <span>Modern Tooling (Vite, TypeScript)</span>
            </li>
            <li className="flex items-center text-gray-700">
              <span className="bg-green-100 text-green-600 p-1 rounded-full mr-3">✓</span>
              <span>E2E Testing (Playwright)</span>
            </li>
          </ul>
        </section>

        {/* Status Section */}
        <section className="md:col-span-2 bg-blue-600 p-6 rounded-lg shadow-lg text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm uppercase tracking-wider font-bold mb-1">Environment Status</p>
              <h3 className="text-2xl font-bold">🚀 Running on Docker</h3>
            </div>
            <div className="text-right">
              <p className="text-blue-200 text-xs mb-1">API v1 Endpoint</p>
              <code className="bg-blue-700 px-2 py-1 rounded text-sm">http://localhost:8000/api/v1</code>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-12 text-center text-gray-500 text-sm">
        Full Project Life Cycle (FPLC) initialized. Ready for Sprint 1.
      </footer>
    </div>
  )
}

export default App
