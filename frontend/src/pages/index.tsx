import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <nav className="bg-black bg-opacity-50 backdrop-blur-md border-b border-purple-500/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-purple-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">⚡</span>
              </div>
              <span className="text-white font-bold text-xl">PROJECT ATLAS</span>
            </div>
          </div>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">AI-Powered Crisis Intelligence</h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">Transform disaster response with autonomous agents, digital twins, and predictive analytics.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/dashboard">
                <button className="bg-gradient-to-r from-red-500 to-purple-500 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition">Launch Dashboard</button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}