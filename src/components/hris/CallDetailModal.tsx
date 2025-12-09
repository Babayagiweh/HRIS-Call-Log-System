import React, { useState } from 'react';
import { CallLog, ResolutionStatus, RESOLUTION_STATUSES } from '@/types/callLog';

interface CallDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  log: CallLog | null;
  onUpdate: (log: CallLog) => void;
  canEdit?: boolean;
}

const getPriorityStyles = (priority: string) => {
  switch (priority) {
    case 'Critical': return 'bg-red-100 text-red-800 border-red-300';
    case 'High': return 'bg-orange-100 text-orange-800 border-orange-300';
    case 'Medium': return 'bg-amber-100 text-amber-800 border-amber-300';
    case 'Low': return 'bg-green-100 text-green-800 border-green-300';
    default: return 'bg-gray-100 text-gray-800 border-gray-300';
  }
};

const getStatusStyles = (status: string) => {
  switch (status) {
    case 'Resolved': return 'bg-emerald-500 text-white';
    case 'In Progress': return 'bg-blue-500 text-white';
    case 'Open': return 'bg-purple-500 text-white';
    case 'Pending': return 'bg-amber-500 text-white';
    case 'Escalated': return 'bg-red-500 text-white';
    case 'Deferred': return 'bg-gray-500 text-white';
    default: return 'bg-gray-500 text-white';
  }
};

const formatDateTime = (dateTime: string) => {
  const date = new Date(dateTime);
  return date.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const CallDetailModal: React.FC<CallDetailModalProps> = ({ isOpen, onClose, log, onUpdate, canEdit = false }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<Partial<CallLog>>({});
  const [activeTab, setActiveTab] = useState<'details' | 'actions' | 'followup'>('details');

  if (!isOpen || !log) return null;


  const handleEdit = () => {
    setEditData({
      status: log.status,
      actionsTaken: log.actionsTaken,
      resolutionSummary: log.resolutionSummary,
      officerRemarks: log.officerRemarks,
      timeSpent: log.timeSpent,
      toolsModulesInvolved: log.toolsModulesInvolved,
      followUpRequired: log.followUpRequired,
      nextAction: log.nextAction,
      responsiblePerson: log.responsiblePerson,
      followUpDate: log.followUpDate || '',
      followUpNotes: log.followUpNotes
    });
    setIsEditing(true);
  };

  const handleSave = () => {
    const updatedLog: CallLog = {
      ...log,
      ...editData,
      dateTimeClosed: editData.status === 'Resolved' && log.status !== 'Resolved' 
        ? new Date().toISOString() 
        : log.dateTimeClosed
    };
    onUpdate(updatedLog);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData({});
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />

        {/* Modal */}
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full mx-auto transform transition-all max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-900 to-blue-700 px-6 py-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-mono text-blue-200 bg-blue-800/50 px-2 py-1 rounded">
                    {log.callId}
                  </span>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusStyles(log.status)}`}>
                    {log.status}
                  </span>
                  <span className={`text-xs font-semibold px-2 py-1 rounded border ${getPriorityStyles(log.priority)}`}>
                    {log.priority}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-white">{log.issueSummary}</h2>
                <p className="text-blue-200 text-sm mt-1">{log.callType} • {formatDateTime(log.dateTime)}</p>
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

          {/* Tabs */}
          <div className="border-b border-gray-200 px-6">
            <nav className="flex gap-6">
              {[
                { id: 'details', label: 'Details' },
                { id: 'actions', label: 'Actions & Resolution' },
                { id: 'followup', label: 'Follow-up' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto max-h-[50vh]">
            {/* Details Tab */}
            {activeTab === 'details' && (
              <div className="space-y-6">
                {/* Caller Information */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Caller Information
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-gray-500">Name</p>
                      <p className="font-medium text-gray-800">{log.callerName}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Staff ID</p>
                      <p className="font-medium text-gray-800">{log.staffId}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Department</p>
                      <p className="font-medium text-gray-800">{log.department}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Campus</p>
                      <p className="font-medium text-gray-800">{log.campus}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Contact</p>
                      <p className="font-medium text-gray-800">{log.contactNumber || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Email</p>
                      <p className="font-medium text-gray-800">{log.email || 'N/A'}</p>
                    </div>
                  </div>
                </div>

                {/* Issue Description */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Issue Description
                  </h3>
                  <p className="text-gray-700 whitespace-pre-wrap">{log.issueDescription}</p>
                </div>

                {/* Initial Assessment */}
                {log.initialAssessment && (
                  <div className="bg-blue-50 rounded-xl p-4">
                    <h3 className="font-semibold text-gray-800 mb-2">Initial Assessment</h3>
                    <p className="text-gray-700">{log.initialAssessment}</p>
                  </div>
                )}
              </div>
            )}

            {/* Actions Tab */}
            {activeTab === 'actions' && (
              <div className="space-y-4">
                {isEditing ? (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <select
                          value={editData.status}
                          onChange={(e) => setEditData({ ...editData, status: e.target.value as ResolutionStatus })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        >
                          {RESOLUTION_STATUSES.map((status) => (
                            <option key={status} value={status}>{status}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Time Spent</label>
                        <input
                          type="text"
                          value={editData.timeSpent || ''}
                          onChange={(e) => setEditData({ ...editData, timeSpent: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          placeholder="e.g., 45 minutes"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Actions Taken</label>
                      <textarea
                        value={editData.actionsTaken || ''}
                        onChange={(e) => setEditData({ ...editData, actionsTaken: e.target.value })}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Describe actions taken..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Tools/Modules Involved</label>
                      <input
                        type="text"
                        value={editData.toolsModulesInvolved || ''}
                        onChange={(e) => setEditData({ ...editData, toolsModulesInvolved: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., Leave Management, Payroll Module"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Resolution Summary</label>
                      <textarea
                        value={editData.resolutionSummary || ''}
                        onChange={(e) => setEditData({ ...editData, resolutionSummary: e.target.value })}
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Summary of resolution..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Officer Remarks</label>
                      <textarea
                        value={editData.officerRemarks || ''}
                        onChange={(e) => setEditData({ ...editData, officerRemarks: e.target.value })}
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Additional remarks..."
                      />
                    </div>
                  </>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-xs text-gray-500">Assigned Officer</p>
                          <p className="font-medium text-gray-800">{log.assignedOfficer || 'Unassigned'}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Time Spent</p>
                          <p className="font-medium text-gray-800">{log.timeSpent || 'Not recorded'}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Tools/Modules</p>
                          <p className="font-medium text-gray-800">{log.toolsModulesInvolved || 'N/A'}</p>
                        </div>
                      </div>
                    </div>

                    {log.actionsTaken && (
                      <div className="bg-blue-50 rounded-xl p-4">
                        <h4 className="font-medium text-gray-800 mb-2">Actions Taken</h4>
                        <p className="text-gray-700">{log.actionsTaken}</p>
                      </div>
                    )}

                    {log.resolutionSummary && (
                      <div className="bg-emerald-50 rounded-xl p-4">
                        <h4 className="font-medium text-gray-800 mb-2">Resolution Summary</h4>
                        <p className="text-gray-700">{log.resolutionSummary}</p>
                      </div>
                    )}

                    {log.officerRemarks && (
                      <div className="bg-amber-50 rounded-xl p-4">
                        <h4 className="font-medium text-gray-800 mb-2">Officer Remarks</h4>
                        <p className="text-gray-700">{log.officerRemarks}</p>
                      </div>
                    )}

                    {log.dateTimeClosed && (
                      <div className="text-sm text-gray-500 flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Closed: {formatDateTime(log.dateTimeClosed)}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Follow-up Tab */}
            {activeTab === 'followup' && (
              <div className="space-y-4">
                {isEditing ? (
                  <>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="followUpRequired"
                        checked={editData.followUpRequired}
                        onChange={(e) => setEditData({ ...editData, followUpRequired: e.target.checked })}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <label htmlFor="followUpRequired" className="text-sm font-medium text-gray-700">
                        Follow-up Required
                      </label>
                    </div>

                    {editData.followUpRequired && (
                      <>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Responsible Person</label>
                            <input
                              type="text"
                              value={editData.responsiblePerson || ''}
                              onChange={(e) => setEditData({ ...editData, responsiblePerson: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Follow-up Date</label>
                            <input
                              type="date"
                              value={editData.followUpDate || ''}
                              onChange={(e) => setEditData({ ...editData, followUpDate: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Next Action</label>
                          <input
                            type="text"
                            value={editData.nextAction || ''}
                            onChange={(e) => setEditData({ ...editData, nextAction: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                          <textarea
                            value={editData.followUpNotes || ''}
                            onChange={(e) => setEditData({ ...editData, followUpNotes: e.target.value })}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  <>
                    {log.followUpRequired ? (
                      <div className="bg-amber-50 rounded-xl p-4 space-y-3">
                        <div className="flex items-center gap-2 text-amber-700">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                          </svg>
                          <span className="font-medium">Follow-up Required</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-gray-500">Next Action</p>
                            <p className="font-medium text-gray-800">{log.nextAction}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Responsible Person</p>
                            <p className="font-medium text-gray-800">{log.responsiblePerson}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Follow-up Date</p>
                            <p className="font-medium text-gray-800">{log.followUpDate}</p>
                          </div>
                        </div>
                        {log.followUpNotes && (
                          <div>
                            <p className="text-xs text-gray-500">Notes</p>
                            <p className="text-gray-700">{log.followUpNotes}</p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <svg className="w-12 h-12 mx-auto mb-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p>No follow-up required for this call</p>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-between">
            {isEditing ? (
              <>
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Save Changes
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={onClose}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors"
                >
                  Close
                </button>
                {canEdit ? (
                  <button
                    onClick={handleEdit}
                    className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                  </button>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <span>Sign in to edit</span>
                  </div>
                )}
              </>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default CallDetailModal;
