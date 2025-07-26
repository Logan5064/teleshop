'use client';

import { useState } from 'react';

interface SimpleStats {
  users: number;
  bots: number;
  revenue: number;
}

export default function SimpleAdminPage() {
  const [stats] = useState<SimpleStats>({
    users: 1247,
    bots: 89,
    revenue: 156800
  });

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard (Simple)</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h3 className="text-lg font-semibold text-gray-300 mb-2">Total Users</h3>
          <p className="text-3xl font-bold text-blue-400">{stats.users.toLocaleString()}</p>
        </div>
        
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h3 className="text-lg font-semibold text-gray-300 mb-2">Active Bots</h3>
          <p className="text-3xl font-bold text-purple-400">{stats.bots.toLocaleString()}</p>
        </div>
        
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h3 className="text-lg font-semibold text-gray-300 mb-2">Revenue</h3>
          <p className="text-3xl font-bold text-green-400">₽{stats.revenue.toLocaleString()}</p>
        </div>
      </div>
      
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex justify-between items-center py-2 border-b border-gray-700">
              <span className="text-gray-300">User action {i}</span>
              <span className="text-sm text-gray-500">{i} min ago</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 