import React, { useState } from 'react';
import { CallLog } from '@/types/callLog';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  logs: CallLog[];
}

const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, logs }) => {
  const [exportFormat, setExportFormat] = useState<'csv' | 'json'>('csv');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [selectedFields, setSelectedFields] = useState<string[]>([
    'callId', 'dateTime', 'callType', 'priority', 'callerName', 
    'department', 'campus', 'issueSummary', 'status', 'assignedOfficer'
  ]);

  const allFields = [
    { key: 'callId', label: 'Call ID' },
    { key: 'dateTime', label: 'Date & Time' },
    { key: 'callType', label: 'Call Type' },
    { key: 'priority', label: 'Priority' },
    { key: 'callerName', label: 'Caller Name' },
    { key: 'staffId', label: 'Staff ID' },
    { key: 'department', label: 'Department' },
    { key: 'campus', label: 'Campus' },
    { key: 'contactNumber', label: 'Contact Number' },
    { key: 'email', label: 'Email' },
    { key: 'issueSummary', label: 'Issue Summary' },
    { key: 'issueDescription', label: 'Issue Description' },
    { key: 'assignedOfficer', label: 'Assigned Officer' },
    { key: 'status', label: 'Status' },
    { key: 'resolutionSummary', label: 'Resolution Summary' },
    { key: 'dateTimeClosed', label: 'Date Closed' }
  ];

  const toggleField = (field: string) => {
    setSelectedFields(prev => 
      prev.includes(field) 
        ? prev.filter(f => f !== field)
        : [...prev, field]
    );
  };

  const filterLogsByDate = (logs: CallLog[]) => {
    if (!dateRange.from && !dateRange.to) return logs;
    
    return logs.filter(log => {
      const logDate = new Date(log.dateTime);
      if (dateRange.from && logDate < new Date(dateRange.from)) return false;
      if (dateRange.to && logDate > new Date(dateRange.to + 'T23:59:59')) return false;
      return true;
    });
  };

  const handleExport = () => {
    const filteredLogs = filterLogsByDate(logs);
    
    if (exportFormat === 'csv') {
      exportCSV(filteredLogs);
    } else {
      exportJSON(filteredLogs);
    }
    
    onClose();
  };

  const exportCSV = (data: CallLog[]) => {
    const headers = selectedFields.map(f => allFields.find(af => af.key === f)?.label || f);
    const rows = data.map(log => 
      selectedFields.map(field => {
        const value = log[field as keyof CallLog];
        if (typeof value === 'string' && value.includes(',')) {
          return `"${value}"`;
        }
        return value || '';
      })
    );

    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    downloadFile(csv, 'hris-call-logs.csv', 'text/csv');
  };

  const exportJSON = (data: CallLog[]) => {
    const filteredData = data.map(log => {
      const filtered: Record<string, any> = {};
      selectedFields.forEach(field => {
        filtered[field] = log[field as keyof CallLog];
      });
      return filtered;
    });

    const json = JSON.stringify(filteredData, null, 2);
    downloadFile(json, 'hris-call-logs.json', 'application/json');
  };

  const downloadFile = (content: string, filename: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
        <div
          className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />

        <div className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full mx-auto transform transition-all">
          <div className="bg-gradient-to-r from-blue-900 to-blue-700 px-6 py-4 rounded-t-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">Export Call Logs</h2>
                <p className="text-blue-200 text-sm">{logs.length} records available</p>
              </div>
              <button
                onClick={onClose}
                className="text-white/80 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <div className="p-6 space-y-5">
            {/* Format Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Export Format</label>
              <div className="flex gap-3">
                <button
                  onClick={() => setExportFormat('csv')}
                  className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
                    exportFormat === 'csv'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <svg className="w-6 h-6 mx-auto mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span className="text-sm font-medium">CSV</span>
                </button>
                <button
                  onClick={() => setExportFormat('json')}
                  className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
                    exportFormat === 'json'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <svg className="w-6 h-6 mx-auto mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                  <span className="text-sm font-medium">JSON</span>
                </button>
              </div>
            </div>

            {/* Date Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date Range (Optional)</label>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="date"
                  value={dateRange.from}
                  onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="date"
                  value={dateRange.to}
                  onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Field Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Fields ({selectedFields.length} selected)
              </label>
              <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-lg p-3 space-y-2">
                {allFields.map((field) => (
                  <label
                    key={field.key}
                    className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded"
                  >
                    <input
                      type="checkbox"
                      checked={selectedFields.includes(field.key)}
                      onChange={() => toggleField(field.key)}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{field.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Preview */}
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-sm text-gray-600">
                <span className="font-medium">Preview:</span> {filterLogsByDate(logs).length} records will be exported with {selectedFields.length} fields
              </p>
            </div>
          </div>

          <div className="px-6 py-4 bg-gray-50 rounded-b-2xl flex justify-between">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleExport}
              disabled={selectedFields.length === 0}
              className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;
