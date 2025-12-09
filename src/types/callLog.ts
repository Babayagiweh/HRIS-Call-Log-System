// HRIS Call Log Types

export type CallType = 
  | 'HRIS Issue' 
  | 'Leave Management' 
  | 'Staff Portal' 
  | 'Account Access' 
  | 'System Error' 
  | 'Other';

export type PriorityLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export type Campus = 'Phase 2' | 'Trafalgar' | 'Hohoe' | 'Dave' | 'Phase 1' | 'Other';

export type ResolutionStatus = 'Open' | 'In Progress' | 'Resolved' | 'Pending' | 'Escalated' | 'Deferred';

export interface CallLog {
  id: string;
  callId: string;
  dateTime: string;
  callType: CallType;
  priority: PriorityLevel;
  
  // Caller Information
  callerName: string;
  staffId: string;
  department: string;
  campus: Campus;
  contactNumber: string;
  email: string;
  
  // Issue Description
  issueSummary: string;
  issueDescription: string;
  
  // Action Taken
  assignedOfficer: string;
  initialAssessment: string;
  actionsTaken: string;
  toolsModulesInvolved: string;
  timeSpent: string;
  
  // Resolution Status
  status: ResolutionStatus;
  resolutionSummary: string;
  officerRemarks: string;
  dateTimeClosed: string | null;
  
  // Follow-up
  followUpRequired: boolean;
  nextAction: string;
  responsiblePerson: string;
  followUpDate: string | null;
  followUpNotes: string;
}

export interface Officer {
  id: string;
  name: string;
  department: string;
  activeTickets: number;
  email: string;
}

export interface DashboardStats {
  totalCalls: number;
  openCalls: number;
  resolvedToday: number;
  avgResolutionTime: string;
  criticalPending: number;
  escalatedCalls: number;
}

export const DEPARTMENTS = [
  'Human Resources',
  'Finance & Accounts',
  'Academic Affairs',
  'Registry',
  'ICT Services',
  'Procurement',
  'Estates & Works',
  'Library Services',
  'Student Affairs',
  'Research & Innovation',
  'Quality Assurance',
  'Internal Audit',
  'Legal Services',
  'Public Relations',
  'Health Services',
  'Other Department'
];

export const CALL_TYPES: CallType[] = [
  'HRIS Issue',
  'Leave Management',
  'Staff Portal',
  'Account Access',
  'System Error',
  'Other'
];

export const PRIORITY_LEVELS: PriorityLevel[] = ['Low', 'Medium', 'High', 'Critical'];

export const CAMPUSES: Campus[] = ['Phase 2', 'Trafalgar', 'Hohoe', 'Dave', 'Phase 1', 'Other'];

export const RESOLUTION_STATUSES: ResolutionStatus[] = [
  'Open',
  'In Progress',
  'Resolved',
  'Pending',
  'Escalated',
  'Deferred'
];
