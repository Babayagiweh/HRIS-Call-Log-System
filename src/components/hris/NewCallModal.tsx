import React, { useState } from 'react';
import { CallLog, CallType, PriorityLevel, Campus, CALL_TYPES, PRIORITY_LEVELS, CAMPUSES, DEPARTMENTS } from '@/types/callLog';
import { generateCallId } from '@/data/mockCallLogs';

interface NewCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (log: CallLog) => void;
}

const NewCallModal: React.FC<NewCallModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    callerName: '',
    staffId: '',
    department: '',
    campus: 'Main' as Campus,
    contactNumber: '',
    email: '',
    callType: 'HRIS Issue' as CallType,
    priority: 'Medium' as PriorityLevel,
    issueSummary: '',
    issueDescription: '',
    assignedOfficer: '',
    initialAssessment: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!formData.callerName.trim()) newErrors.callerName = 'Caller name is required';
      if (!formData.staffId.trim()) newErrors.staffId = 'Staff ID is required';
      if (!formData.department) newErrors.department = 'Department is required';
      if (!formData.contactNumber.trim() && !formData.email.trim()) {
        newErrors.contactNumber = 'Phone or email is required';
      }
    } else if (currentStep === 2) {
      if (!formData.issueSummary.trim()) newErrors.issueSummary = 'Issue summary is required';
      if (!formData.issueDescription.trim()) newErrors.issueDescription = 'Issue description is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = () => {
    if (!validateStep(step)) return;

    const newLog: CallLog = {
      id: Date.now().toString(),
      callId: generateCallId(),
      dateTime: new Date().toISOString(),
      callType: formData.callType,
      priority: formData.priority,
      callerName: formData.callerName,
      staffId: formData.staffId,
      department: formData.department,
      campus: formData.campus,
      contactNumber: formData.contactNumber,
      email: formData.email,
      issueSummary: formData.issueSummary,
      issueDescription: formData.issueDescription,
      assignedOfficer: formData.assignedOfficer || 'Unassigned',
      initialAssessment: formData.initialAssessment,
      actionsTaken: '',
      toolsModulesInvolved: '',
      timeSpent: '',
      status: 'Open',
      resolutionSummary: '',
      officerRemarks: '',
      dateTimeClosed: null,
      followUpRequired: false,
      nextAction: '',
      responsiblePerson: '',
      followUpDate: null,
      followUpNotes: ''
    };

    onSubmit(newLog);
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setFormData({
      callerName: '',
      staffId: '',
      department: '',
      campus: 'Main',
      contactNumber: '',
      email: '',
      callType: 'HRIS Issue',
      priority: 'Medium',
      issueSummary: '',
      issueDescription: '',
      assignedOfficer: '',
      initialAssessment: ''
    });
    setStep(1);
    setErrors({});
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />

        {/* Modal */}
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-auto transform transition-all">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-900 to-blue-700 px-6 py-4 rounded-t-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">New Call Log Entry</h2>
                <p className="text-blue-200 text-sm">Step {step} of 3</p>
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

            {/* Progress Bar */}
            <div className="mt-4 flex gap-2">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    s <= step ? 'bg-white' : 'bg-blue-500/40'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Body */}
          <div className="p-6 max-h-[60vh] overflow-y-auto">
            {/* Step 1: Caller Information */}
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Caller Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Caller Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.callerName}
                      onChange={(e) => setFormData({ ...formData, callerName: e.target.value })}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                        errors.callerName ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="e.g., Dr. Emmanuel Adjei"
                    />
                    {errors.callerName && <p className="text-red-500 text-xs mt-1">{errors.callerName}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Staff ID <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.staffId}
                      onChange={(e) => setFormData({ ...formData, staffId: e.target.value })}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                        errors.staffId ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="e.g., UHAS/STF/2019/0234"
                    />
                    {errors.staffId && <p className="text-red-500 text-xs mt-1">{errors.staffId}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Department <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                        errors.department ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select Department</option>
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                    {errors.department && <p className="text-red-500 text-xs mt-1">{errors.department}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Campus</label>
                    <select
                      value={formData.campus}
                      onChange={(e) => setFormData({ ...formData, campus: e.target.value as Campus })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      {CAMPUSES.map((campus) => (
                        <option key={campus} value={campus}>{campus}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number</label>
                    <input
                      type="tel"
                      value={formData.contactNumber}
                      onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                        errors.contactNumber ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="+233 XX XXX XXXX"
                    />
                    {errors.contactNumber && <p className="text-red-500 text-xs mt-1">{errors.contactNumber}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="email@uhas.edu.gh"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Issue Details */}
            {step === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Issue Details</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Call Type</label>
                    <select
                      value={formData.callType}
                      onChange={(e) => setFormData({ ...formData, callType: e.target.value as CallType })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      {CALL_TYPES.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Priority Level</label>
                    <select
                      value={formData.priority}
                      onChange={(e) => setFormData({ ...formData, priority: e.target.value as PriorityLevel })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      {PRIORITY_LEVELS.map((priority) => (
                        <option key={priority} value={priority}>{priority}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Issue Summary <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.issueSummary}
                    onChange={(e) => setFormData({ ...formData, issueSummary: e.target.value })}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                      errors.issueSummary ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Brief summary of the issue"
                  />
                  {errors.issueSummary && <p className="text-red-500 text-xs mt-1">{errors.issueSummary}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Detailed Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.issueDescription}
                    onChange={(e) => setFormData({ ...formData, issueDescription: e.target.value })}
                    rows={4}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                      errors.issueDescription ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Provide detailed information about the issue..."
                  />
                  {errors.issueDescription && <p className="text-red-500 text-xs mt-1">{errors.issueDescription}</p>}
                </div>
              </div>
            )}

            {/* Step 3: Assignment & Assessment */}
            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Assignment & Initial Assessment</h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Officer</label>
                  <select
                    value={formData.assignedOfficer}
                    onChange={(e) => setFormData({ ...formData, assignedOfficer: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Officer (Optional)</option>
                    <option value="Kwame Asante">Kwame Asante - ICT Services (5 active)</option>
                    <option value="Ama Serwaa">Ama Serwaa - HR Support (3 active)</option>
                    <option value="Kofi Mensah">Kofi Mensah - ICT Services (7 active)</option>
                    <option value="Akua Boateng">Akua Boateng - HR Support (2 active)</option>
                    <option value="Yaw Darko">Yaw Darko - Systems Admin (4 active)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Initial Assessment</label>
                  <textarea
                    value={formData.initialAssessment}
                    onChange={(e) => setFormData({ ...formData, initialAssessment: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Initial assessment of the issue (optional)..."
                  />
                </div>

                {/* Preview */}
                <div className="bg-gray-50 rounded-lg p-4 mt-4">
                  <h4 className="font-medium text-gray-700 mb-2">Call Log Preview</h4>
                  <div className="text-sm space-y-1">
                    <p><span className="text-gray-500">Caller:</span> {formData.callerName}</p>
                    <p><span className="text-gray-500">Department:</span> {formData.department}</p>
                    <p><span className="text-gray-500">Type:</span> {formData.callType}</p>
                    <p><span className="text-gray-500">Priority:</span> {formData.priority}</p>
                    <p><span className="text-gray-500">Summary:</span> {formData.issueSummary}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-gray-50 rounded-b-2xl flex justify-between">
            <button
              onClick={step === 1 ? onClose : handleBack}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors"
            >
              {step === 1 ? 'Cancel' : 'Back'}
            </button>
            
            <button
              onClick={step === 3 ? handleSubmit : handleNext}
              className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              {step === 3 ? (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Create Call Log
                </>
              ) : (
                <>
                  Next
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewCallModal;
