import React, { useState } from 'react';
import Link from 'next/link';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-slate-900">
      <header className="bg-black border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/">
            <div className="flex items-center space-x-3 cursor-pointer">
              <span className="text-white font-bold text-xl">⚡ ATLAS</span>
            </div>
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex space-x-4 mb-8 border-b border-purple-500/20 pb-4">
          {['overview', 'agents', 'analytics'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 rounded-lg font-semibold transition ${ activeTab === tab ? 'bg-purple-500 text-white' : 'text-gray-400 hover:text-white' }`}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[{ label: 'Active Crises', value: '3', icon: '🚨' }, { label: 'Resources', value: '1,240', icon: '🚚' }, { label: 'Efficiency', value: '94%', icon: '📊' }, { label: 'Protected', value: '2.1M', icon: '👥' }].map((stat, i) => (
                <div key={i} className="bg-gradient-to-br from-purple-500/10 to-red-500/10 p-6 rounded-xl border border-purple-500/20">
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                  <p className="text-white text-2xl font-bold">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'agents' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[{ name: 'Crisis Detection', status: 'active' }, { name: 'Impact Assessment', status: 'idle' }, { name: 'Logistics Planning', status: 'idle' }, { name: 'Commander', status: 'active' }].map((agent, i) => (
              <div key={i} className="bg-black/50 rounded-xl border border-purple-500/20 p-6">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-semibold text-white">{agent.name}</h3>
                  <div className={`w-3 h-3 rounded-full ${ agent.status === 'active' ? 'bg-green-500' : 'bg-gray-500' }`}></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}