import React from 'react';
import { CallLog } from '@/types/callLog';

interface PrintableCallLogProps {
  log: CallLog;
  onClose: () => void;
}

const formatDateTime = (dateTime: string | null) => {
  if (!dateTime) return 'N/A';
  const date = new Date(dateTime);
  return date.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const PrintableCallLog: React.FC<PrintableCallLogProps> = ({ log, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-white overflow-y-auto print:relative print:overflow-visible">
      {/* Print Controls - Hidden when printing */}
      <div className="print:hidden sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">Print Preview</h2>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors"
          >
            Close
          </button>
          <button
            onClick={handlePrint}
            className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print
          </button>
        </div>
      </div>

      {/* Printable Content */}
      <div className="max-w-3xl mx-auto p-8 print:p-0 print:max-w-none">
        {/* Header */}
        <div className="text-center mb-6 pb-4 border-b-2 border-gray-800">
          <h1 className="text-2xl font-bold text-gray-900">UNIVERSITY OF HEALTH & ALLIED SCIENCES</h1>
          <h2 className="text-lg font-semibold text-gray-700 mt-1">HRIS CALL LOG SYSTEM</h2>
          <p className="text-sm text-gray-600 mt-1">CALL LOG / SUPPORT REQUEST SHEET</p>
        </div>

        {/* Call ID and Meta */}
        <div className="flex justify-between items-center mb-6 bg-gray-100 p-3 rounded print:bg-gray-100">
          <div>
            <span className="text-sm text-gray-600">Call ID:</span>
            <span className="ml-2 font-mono font-bold text-gray-900">{log.callId}</span>
          </div>
          <div className="flex gap-4">
            <div>
              <span className="text-sm text-gray-600">Priority:</span>
              <span className={`ml-2 font-semibold ${
                log.priority === 'Critical' ? 'text-red-600' :
                log.priority === 'High' ? 'text-orange-600' :
                log.priority === 'Medium' ? 'text-amber-600' : 'text-green-600'
              }`}>{log.priority}</span>
            </div>
            <div>
              <span className="text-sm text-gray-600">Status:</span>
              <span className="ml-2 font-semibold text-gray-900">{log.status}</span>
            </div>
          </div>
        </div>

        {/* Section 1: Call Details */}
        <div className="mb-6">
          <h3 className="text-sm font-bold text-gray-800 bg-blue-100 px-3 py-2 rounded-t print:bg-blue-100">
            1. CALL DETAILS
          </h3>
          <div className="border border-gray-300 border-t-0 p-4 rounded-b">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500">Date & Time of Call</p>
                <p className="font-medium">{formatDateTime(log.dateTime)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Call Type</p>
                <p className="font-medium">{log.callType}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Caller Information */}
        <div className="mb-6">
          <h3 className="text-sm font-bold text-gray-800 bg-blue-100 px-3 py-2 rounded-t print:bg-blue-100">
            2. CALLER INFORMATION
          </h3>
          <div className="border border-gray-300 border-t-0 p-4 rounded-b">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500">Caller Name</p>
                <p className="font-medium">{log.callerName}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Staff ID</p>
                <p className="font-medium">{log.staffId}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Department/Unit</p>
                <p className="font-medium">{log.department}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Campus</p>
                <p className="font-medium">{log.campus}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Contact Number</p>
                <p className="font-medium">{log.contactNumber || 'N/A'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="font-medium">{log.email || 'N/A'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Issue Description */}
        <div className="mb-6">
          <h3 className="text-sm font-bold text-gray-800 bg-blue-100 px-3 py-2 rounded-t print:bg-blue-100">
            3. ISSUE DESCRIPTION
          </h3>
          <div className="border border-gray-300 border-t-0 p-4 rounded-b">
            <div className="mb-4">
              <p className="text-xs text-gray-500">Summary of Issue</p>
              <p className="font-medium">{log.issueSummary}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Detailed Issue Description</p>
              <p className="text-sm whitespace-pre-wrap">{log.issueDescription}</p>
            </div>
          </div>
        </div>

        {/* Section 4: Action Taken */}
        <div className="mb-6">
          <h3 className="text-sm font-bold text-gray-800 bg-blue-100 px-3 py-2 rounded-t print:bg-blue-100">
            4. ACTION TAKEN
          </h3>
          <div className="border border-gray-300 border-t-0 p-4 rounded-b">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500">Assigned Officer / Handler</p>
                <p className="font-medium">{log.assignedOfficer || 'Unassigned'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Time Spent</p>
                <p className="font-medium">{log.timeSpent || 'Not recorded'}</p>
              </div>
            </div>
            <div className="mb-4">
              <p className="text-xs text-gray-500">Initial Assessment</p>
              <p className="text-sm">{log.initialAssessment || 'N/A'}</p>
            </div>
            <div className="mb-4">
              <p className="text-xs text-gray-500">Action(s) Taken</p>
              <p className="text-sm">{log.actionsTaken || 'N/A'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Tools/Modules Involved</p>
              <p className="text-sm">{log.toolsModulesInvolved || 'N/A'}</p>
            </div>
          </div>
        </div>

        {/* Section 5: Resolution Status */}
        <div className="mb-6">
          <h3 className="text-sm font-bold text-gray-800 bg-blue-100 px-3 py-2 rounded-t print:bg-blue-100">
            5. RESOLUTION STATUS
          </h3>
          <div className="border border-gray-300 border-t-0 p-4 rounded-b">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500">Final Status</p>
                <p className="font-medium">{log.status}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Date & Time Closed</p>
                <p className="font-medium">{formatDateTime(log.dateTimeClosed)}</p>
              </div>
            </div>
            <div className="mb-4">
              <p className="text-xs text-gray-500">Resolution Summary</p>
              <p className="text-sm">{log.resolutionSummary || 'N/A'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Officer's Remarks</p>
              <p className="text-sm">{log.officerRemarks || 'N/A'}</p>
            </div>
          </div>
        </div>

        {/* Section 6: Follow-up */}
        <div className="mb-6">
          <h3 className="text-sm font-bold text-gray-800 bg-blue-100 px-3 py-2 rounded-t print:bg-blue-100">
            6. FOLLOW-UP (IF ANY)
          </h3>
          <div className="border border-gray-300 border-t-0 p-4 rounded-b">
            {log.followUpRequired ? (
              <>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-500">Next Action Required</p>
                    <p className="font-medium">{log.nextAction || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Responsible Person</p>
                    <p className="font-medium">{log.responsiblePerson || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Follow-up Date</p>
                    <p className="font-medium">{log.followUpDate || 'N/A'}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Notes</p>
                  <p className="text-sm">{log.followUpNotes || 'N/A'}</p>
                </div>
              </>
            ) : (
              <p className="text-gray-500 italic">No follow-up required</p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-4 border-t border-gray-300 text-center text-xs text-gray-500">
          <p>Generated from UHAS-HRIS Call Log System on {new Date().toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default PrintableCallLog;
