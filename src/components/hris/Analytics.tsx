import React from 'react';
import { CallLog } from '@/types/callLog';

interface AnalyticsProps {
  logs: CallLog[];
}

const Analytics: React.FC<AnalyticsProps> = ({ logs }) => {
  // Calculate statistics
  const callTypeStats = logs.reduce((acc, log) => {
    acc[log.callType] = (acc[log.callType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const statusStats = logs.reduce((acc, log) => {
    acc[log.status] = (acc[log.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const campusStats = logs.reduce((acc, log) => {
    acc[log.campus] = (acc[log.campus] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const priorityStats = logs.reduce((acc, log) => {
    acc[log.priority] = (acc[log.priority] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const callTypeColors: Record<string, string> = {
    'HRIS Issue': 'bg-blue-500',
    'Leave Management': 'bg-emerald-500',
    'Payroll Query': 'bg-amber-500',
    'Account Access': 'bg-purple-500',
    'System Error': 'bg-red-500',
    'Other': 'bg-gray-500'
  };

  const statusColors: Record<string, string> = {
    'Resolved': 'bg-emerald-500',
    'In Progress': 'bg-blue-500',
    'Open': 'bg-purple-500',
    'Pending': 'bg-amber-500',
    'Escalated': 'bg-red-500',
    'Deferred': 'bg-gray-500'
  };

  const priorityColors: Record<string, string> = {
    'Critical': 'bg-red-500',
    'High': 'bg-orange-500',
    'Medium': 'bg-amber-500',
    'Low': 'bg-green-500'
  };

  const maxCallType = Math.max(...Object.values(callTypeStats), 1);
  const maxStatus = Math.max(...Object.values(statusStats), 1);
  const maxCampus = Math.max(...Object.values(campusStats), 1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">Analytics Dashboard</h2>
        <div className="text-sm text-gray-500">
          Based on {logs.length} call logs
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Call Types Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            By Call Type
          </h3>
          <div className="space-y-3">
            {Object.entries(callTypeStats).map(([type, count]) => (
              <div key={type}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600 truncate">{type}</span>
                  <span className="font-medium text-gray-800">{count}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${callTypeColors[type] || 'bg-gray-500'} rounded-full transition-all duration-500`}
                    style={{ width: `${(count / maxCallType) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status Distribution */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            By Status
          </h3>
          <div className="space-y-3">
            {Object.entries(statusStats).map(([status, count]) => (
              <div key={status}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{status}</span>
                  <span className="font-medium text-gray-800">{count}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${statusColors[status] || 'bg-gray-500'} rounded-full transition-all duration-500`}
                    style={{ width: `${(count / maxStatus) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Campus Distribution */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            By Campus
          </h3>
          <div className="space-y-3">
            {Object.entries(campusStats).map(([campus, count]) => (
              <div key={campus}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{campus}</span>
                  <span className="font-medium text-gray-800">{count}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-500"
                    style={{ width: `${(count / maxCampus) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Breakdown */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            By Priority
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {['Critical', 'High', 'Medium', 'Low'].map((priority) => (
              <div
                key={priority}
                className={`rounded-lg p-3 text-center ${
                  priority === 'Critical' ? 'bg-red-50' :
                  priority === 'High' ? 'bg-orange-50' :
                  priority === 'Medium' ? 'bg-amber-50' : 'bg-green-50'
                }`}
              >
                <p className={`text-2xl font-bold ${
                  priority === 'Critical' ? 'text-red-600' :
                  priority === 'High' ? 'text-orange-600' :
                  priority === 'Medium' ? 'text-amber-600' : 'text-green-600'
                }`}>
                  {priorityStats[priority] || 0}
                </p>
                <p className="text-xs text-gray-600 mt-1">{priority}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Resolution Rate */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="font-semibold text-gray-800 mb-4">Resolution Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="relative w-32 h-32 mx-auto">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="#e5e7eb"
                  strokeWidth="12"
                  fill="none"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="#10b981"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${((statusStats['Resolved'] || 0) / logs.length) * 352} 352`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-800">
                  {logs.length > 0 ? Math.round(((statusStats['Resolved'] || 0) / logs.length) * 100) : 0}%
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-2">Resolution Rate</p>
          </div>

          <div className="text-center">
            <div className="relative w-32 h-32 mx-auto">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="#e5e7eb"
                  strokeWidth="12"
                  fill="none"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="#3b82f6"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${((statusStats['In Progress'] || 0) / logs.length) * 352} 352`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-800">
                  {statusStats['In Progress'] || 0}
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-2">In Progress</p>
          </div>

          <div className="text-center">
            <div className="relative w-32 h-32 mx-auto">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="#e5e7eb"
                  strokeWidth="12"
                  fill="none"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="#ef4444"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${((statusStats['Escalated'] || 0) / logs.length) * 352} 352`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-800">
                  {statusStats['Escalated'] || 0}
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-2">Escalated</p>
          </div>
        </div>
      </div>

      {/* Recent Trends */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="font-semibold text-gray-800 mb-4">Key Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center gap-2 text-blue-700 mb-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              <span className="font-medium">Top Issue Type</span>
            </div>
            <p className="text-lg font-bold text-gray-800">
              {Object.entries(callTypeStats).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'}
            </p>
            <p className="text-sm text-gray-600">
              {Object.entries(callTypeStats).sort((a, b) => b[1] - a[1])[0]?.[1] || 0} calls
            </p>
          </div>

          <div className="bg-emerald-50 rounded-lg p-4">
            <div className="flex items-center gap-2 text-emerald-700 mb-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-medium">Most Active Campus</span>
            </div>
            <p className="text-lg font-bold text-gray-800">
              {Object.entries(campusStats).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'}
            </p>
            <p className="text-sm text-gray-600">
              {Object.entries(campusStats).sort((a, b) => b[1] - a[1])[0]?.[1] || 0} calls
            </p>
          </div>

          <div className="bg-amber-50 rounded-lg p-4">
            <div className="flex items-center gap-2 text-amber-700 mb-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-medium">Pending Follow-ups</span>
            </div>
            <p className="text-lg font-bold text-gray-800">
              {logs.filter(l => l.followUpRequired && l.status !== 'Resolved').length}
            </p>
            <p className="text-sm text-gray-600">require attention</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
