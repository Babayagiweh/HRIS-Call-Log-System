import React from 'react';
import { CallType, PriorityLevel, ResolutionStatus, Campus, CALL_TYPES, PRIORITY_LEVELS, RESOLUTION_STATUSES, CAMPUSES } from '@/types/callLog';

interface FiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  statusFilter: ResolutionStatus | 'All';
  setStatusFilter: (status: ResolutionStatus | 'All') => void;
  priorityFilter: PriorityLevel | 'All';
  setPriorityFilter: (priority: PriorityLevel | 'All') => void;
  callTypeFilter: CallType | 'All';
  setCallTypeFilter: (type: CallType | 'All') => void;
  campusFilter: Campus | 'All';
  setCampusFilter: (campus: Campus | 'All') => void;
  onClearFilters: () => void;
}

const Filters: React.FC<FiltersProps> = ({
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
  callTypeFilter,
  setCallTypeFilter,
  campusFilter,
  setCampusFilter,
  onClearFilters
}) => {
  const hasActiveFilters = 
    searchQuery || 
    statusFilter !== 'All' || 
    priorityFilter !== 'All' || 
    callTypeFilter !== 'All' || 
    campusFilter !== 'All';

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1">
          <div className="relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search by Call ID, name, department, or issue..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>
        </div>

        {/* Filter Dropdowns */}
        <div className="flex flex-wrap gap-3">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as ResolutionStatus | 'All')}
            className="px-3 py-2.5 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          >
            <option value="All">All Status</option>
            {RESOLUTION_STATUSES.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>

          {/* Priority Filter */}
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as PriorityLevel | 'All')}
            className="px-3 py-2.5 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          >
            <option value="All">All Priority</option>
            {PRIORITY_LEVELS.map((priority) => (
              <option key={priority} value={priority}>{priority}</option>
            ))}
          </select>

          {/* Call Type Filter */}
          <select
            value={callTypeFilter}
            onChange={(e) => setCallTypeFilter(e.target.value as CallType | 'All')}
            className="px-3 py-2.5 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          >
            <option value="All">All Types</option>
            {CALL_TYPES.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          {/* Campus Filter */}
          <select
            value={campusFilter}
            onChange={(e) => setCampusFilter(e.target.value as Campus | 'All')}
            className="px-3 py-2.5 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          >
            <option value="All">All Campuses</option>
            {CAMPUSES.map((campus) => (
              <option key={campus} value={campus}>{campus}</option>
            ))}
          </select>

          {/* Clear Filters Button */}
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="px-4 py-2.5 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Filters;
