import React, { useState, useMemo } from 'react';
import { CallLog, CallType, PriorityLevel, ResolutionStatus, Campus } from '@/types/callLog';
import { mockCallLogs, calculateDashboardStats } from '@/data/mockCallLogs';
import { useAuth } from '@/contexts/AuthContext';
import StatsCards from '@/components/hris/StatsCards';
import CallLogCard from '@/components/hris/CallLogCard';
import Filters from '@/components/hris/Filters';
import NewCallModal from '@/components/hris/NewCallModal';
import CallDetailModal from '@/components/hris/CallDetailModal';
import Analytics from '@/components/hris/Analytics';
import ExportModal from '@/components/hris/ExportModal';
import PrintableCallLog from '@/components/hris/PrintableCallLog';
import LoginModal from '@/components/hris/LoginModal';
const heroImage = 'https://d64gsuwffb70l.cloudfront.net/6937ea237f0ff6383f300e18_1765272213093_7c535c53.jpg';
const AppLayout: React.FC = () => {
  const {
    user,
    isAuthenticated,
    logout,
    canEditLog
  } = useAuth();

  // State management
  const [callLogs, setCallLogs] = useState<CallLog[]>(mockCallLogs);
  const [activeView, setActiveView] = useState<'dashboard' | 'analytics'>('dashboard');

  // Modal states
  const [isNewCallModalOpen, setIsNewCallModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [selectedLog, setSelectedLog] = useState<CallLog | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [printLog, setPrintLog] = useState<CallLog | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ResolutionStatus | 'All'>('All');
  const [priorityFilter, setPriorityFilter] = useState<PriorityLevel | 'All'>('All');
  const [callTypeFilter, setCallTypeFilter] = useState<CallType | 'All'>('All');
  const [campusFilter, setCampusFilter] = useState<Campus | 'All'>('All');
  const [sortBy, setSortBy] = useState<'recent' | 'priority' | 'status'>('recent');

  // Calculate stats
  const stats = useMemo(() => calculateDashboardStats(callLogs), [callLogs]);

  // Filter and sort logs
  const filteredLogs = useMemo(() => {
    let logs = callLogs.filter(log => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch = log.callId.toLowerCase().includes(query) || log.callerName.toLowerCase().includes(query) || log.department.toLowerCase().includes(query) || log.issueSummary.toLowerCase().includes(query) || log.issueDescription.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }
      if (statusFilter !== 'All' && log.status !== statusFilter) return false;
      if (priorityFilter !== 'All' && log.priority !== priorityFilter) return false;
      if (callTypeFilter !== 'All' && log.callType !== callTypeFilter) return false;
      if (campusFilter !== 'All' && log.campus !== campusFilter) return false;
      return true;
    });
    const priorityOrder = {
      'Critical': 0,
      'High': 1,
      'Medium': 2,
      'Low': 3
    };
    const statusOrder = {
      'Open': 0,
      'In Progress': 1,
      'Pending': 2,
      'Escalated': 3,
      'Deferred': 4,
      'Resolved': 5
    };
    switch (sortBy) {
      case 'priority':
        logs = logs.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
        break;
      case 'status':
        logs = logs.sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);
        break;
      case 'recent':
      default:
        logs = logs.sort((a, b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime());
        break;
    }
    return logs;
  }, [callLogs, searchQuery, statusFilter, priorityFilter, callTypeFilter, campusFilter, sortBy]);

  // Handlers
  const handleNewCall = (log: CallLog) => {
    setCallLogs(prev => [log, ...prev]);
  };
  const handleUpdateLog = (updatedLog: CallLog) => {
    setCallLogs(prev => prev.map(log => log.id === updatedLog.id ? updatedLog : log));
    setSelectedLog(updatedLog);
  };
  const handleViewDetail = (log: CallLog) => {
    setSelectedLog(log);
    setIsDetailModalOpen(true);
  };
  const clearFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
    setPriorityFilter('All');
    setCallTypeFilter('All');
    setCampusFilter('All');
  };
  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  // If printing, show printable view
  if (printLog) {
    return <PrintableCallLog log={printLog} onClose={() => setPrintLog(null)} />;
  }
  return <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="from-blue-900 via-blue-800 to-blue-900 text-white bg-transparent bg-[url('https://d64gsuwffb70l.cloudfront.net/68a5dcfe766a1e6fef46f01a_1765273674726_966623aa.jpeg')] bg-contain bg-center">
        {/* Top Bar */}
        <div className="border-b border-blue-700/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg font-bold">UHAS-HRIS</h1>
                <p className="text-xs text-black">Call Log System</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-blue-200 hidden sm:block">
                {new Date().toLocaleDateString('en-GB', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}
              </span>
              
              {/* User Authentication Section */}
              {isAuthenticated && user ? <div className="relative">
                  <button onClick={() => setShowUserMenu(!showUserMenu)} className="flex items-center gap-2 bg-blue-700/50 hover:bg-blue-700 px-3 py-1.5 rounded-lg transition-colors">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div className="hidden md:block text-left">
                      <p className="text-sm font-medium">{user.name}</p>
                      <p className="text-xs text-blue-200">{user.role}</p>
                    </div>
                    <svg className={`w-4 h-4 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* User Dropdown Menu */}
                  {showUserMenu && <>
                      <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
                      <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50">
                        <div className="px-4 py-3 border-b border-gray-100">
                          <p className="text-sm font-semibold text-gray-800">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                          <span className={`inline-block mt-1 px-2 py-0.5 text-xs font-medium rounded-full ${user.role === 'Admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                            {user.role}
                          </span>
                        </div>
                        <div className="py-1">
                          <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            My Profile
                          </button>
                          <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            Settings
                          </button>
                        </div>
                        <div className="border-t border-gray-100 py-1">
                          <button onClick={handleLogout} className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                            Sign Out
                          </button>
                        </div>
                      </div>
                    </>}
                </div> : <button onClick={() => setIsLoginModalOpen(true)} className="flex items-center gap-2 bg-white text-blue-900 px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                  Sign In
                </button>}
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img src={heroImage} alt="UHAS Campus" className="w-full h-full object-cover" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">Call Log System</h2>
                <p className="mt-1 text-black text-base">
                  University of Health & Allied Sciences • HRIS Support Management
                </p>
                {isAuthenticated && user && <p className="text-sm text-blue-300 mt-2" data-mixed-content="true" data-mixed-content="true" data-mixed-content="true" data-mixed-content="true" data-mixed-content="true" data-mixed-content="true" data-mixed-content="true">
                    Welcome back, {user.name.split(' ')[0]}! You are logged in as {user.role}.
                  </p>}
              </div>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => isAuthenticated ? setIsNewCallModalOpen(true) : setIsLoginModalOpen(true)} className="px-5 py-2.5 bg-white text-blue-900 font-semibold rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2 shadow-lg">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  New Call Log
                </button>
                <button onClick={() => setIsExportModalOpen(true)} className="px-5 py-2.5 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Export
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-1">
            <button onClick={() => setActiveView('dashboard')} className={`px-6 py-3 text-sm font-medium rounded-t-lg transition-colors ${activeView === 'dashboard' ? 'bg-gray-50 text-blue-900' : 'text-blue-200 hover:text-white hover:bg-blue-800/50'}`}>
              <span className="flex items-center gap-2 text-black">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
                Dashboard
              </span>
            </button>
            <button onClick={() => setActiveView('analytics')} className={`px-6 py-3 text-sm font-medium rounded-t-lg transition-colors ${activeView === 'analytics' ? 'bg-gray-50 text-blue-900' : 'text-blue-200 hover:text-white hover:bg-blue-800/50'}`}>
              <span className="flex items-center gap-2 text-black text-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Analytics
              </span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeView === 'dashboard' ? <>
            {/* Stats Cards */}
            <div className="mb-6">
              <StatsCards stats={stats} />
            </div>

            {/* Filters */}
            <Filters searchQuery={searchQuery} setSearchQuery={setSearchQuery} statusFilter={statusFilter} setStatusFilter={setStatusFilter} priorityFilter={priorityFilter} setPriorityFilter={setPriorityFilter} callTypeFilter={callTypeFilter} setCallTypeFilter={setCallTypeFilter} campusFilter={campusFilter} setCampusFilter={setCampusFilter} onClearFilters={clearFilters} />

            {/* Results Count */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-600" data-mixed-content="true" data-mixed-content="true" data-mixed-content="true" data-mixed-content="true" data-mixed-content="true" data-mixed-content="true" data-mixed-content="true">
                Showing <span className="font-semibold">{filteredLogs.length}</span> of{' '}
                <span className="font-semibold">{callLogs.length}</span> call logs
              </p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Sort by:</span>
                <select value={sortBy} onChange={e => setSortBy(e.target.value as 'recent' | 'priority' | 'status')} className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-blue-500">
                  <option value="recent">Most Recent</option>
                  <option value="priority">Priority (High to Low)</option>
                  <option value="status">Status</option>
                </select>
              </div>
            </div>

            {/* Call Log Grid */}
            {filteredLogs.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredLogs.map(log => <CallLogCard key={log.id} log={log} onClick={() => handleViewDetail(log)} />)}
              </div> : <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-lg font-medium text-gray-800 mb-1">No call logs found</h3>
                <p className="text-gray-500 mb-4">Try adjusting your filters or search query</p>
                <button onClick={clearFilters} className="px-4 py-2 text-blue-600 hover:text-blue-700 font-medium">
                  Clear all filters
                </button>
              </div>}

            {/* Quick Actions */}
            <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button onClick={() => isAuthenticated ? setIsNewCallModalOpen(true) : setIsLoginModalOpen(true)} className="flex flex-col items-center p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all group">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-2 group-hover:bg-blue-200 transition-colors">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-gray-700">New Call</span>
                </button>

                <button onClick={() => {
              setStatusFilter('Open');
              setActiveView('dashboard');
            }} className="flex flex-col items-center p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition-all group">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-2 group-hover:bg-purple-200 transition-colors">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-gray-700">View Open</span>
                </button>

                <button onClick={() => {
              setPriorityFilter('Critical');
              setActiveView('dashboard');
            }} className="flex flex-col items-center p-4 bg-white rounded-lg border border-gray-200 hover:border-red-300 hover:shadow-md transition-all group">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-2 group-hover:bg-red-200 transition-colors">
                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-gray-700">Critical</span>
                </button>

                <button onClick={() => setIsExportModalOpen(true)} className="flex flex-col items-center p-4 bg-white rounded-lg border border-gray-200 hover:border-emerald-300 hover:shadow-md transition-all group">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-2 group-hover:bg-emerald-200 transition-colors">
                    <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-gray-700">Reports</span>
                </button>
              </div>
            </div>
          </> : <Analytics logs={callLogs} />}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold">UHAS-HRIS</h3>
                  <p className="text-sm text-gray-400">Call Log System</p>
                </div>
              </div>
              <p className="text-sm text-gray-400 max-w-md">The official HRIS Call Log System for HRIS. Streamlining support request management and improving service delivery.</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button onClick={() => setActiveView('dashboard')} className="hover:text-white transition-colors">Dashboard</button></li>
                <li><button onClick={() => setActiveView('analytics')} className="hover:text-white transition-colors">Analytics</button></li>
                <li><button onClick={() => isAuthenticated ? setIsNewCallModalOpen(true) : setIsLoginModalOpen(true)} className="hover:text-white transition-colors">New Call Log</button></li>
                <li><button onClick={() => setIsExportModalOpen(true)} className="hover:text-white transition-colors">Export Reports</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  hris@uhas.edu.gh
                </li>
                <li className="flex items-center gap-2"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>+233 59 323 1179</li>
                <li className="flex items-center gap-2"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>PMB 31
Ho, Volta Region, Ghana</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500" data-mixed-content="true" data-mixed-content="true" data-mixed-content="true" data-mixed-content="true" data-mixed-content="true" data-mixed-content="true" data-mixed-content="true">
              © {new Date().getFullYear()} University of Health & Allied Sciences. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <button className="hover:text-white transition-colors">uhaspvs</button>
              <button className="hover:text-white transition-colors">Staff portal</button>
              <button className="hover:text-white transition-colors">Help Center</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />

      <NewCallModal isOpen={isNewCallModalOpen} onClose={() => setIsNewCallModalOpen(false)} onSubmit={handleNewCall} />

      <CallDetailModal isOpen={isDetailModalOpen} onClose={() => {
      setIsDetailModalOpen(false);
      setSelectedLog(null);
    }} log={selectedLog} onUpdate={handleUpdateLog} canEdit={selectedLog ? canEditLog(selectedLog.assignedOfficer) : false} />

      <ExportModal isOpen={isExportModalOpen} onClose={() => setIsExportModalOpen(false)} logs={filteredLogs} />
    </div>;
};
export default AppLayout;