export type CaseStatus = 'pending' | 'under_review' | 'approved' | 'rejected' | 'needs_info';

export type CaseType = 'business_license' | 'building_permit' | 'liquor_license' | 'health_permit' | 'special_event';

export interface Case {
  id: string;
  caseNumber: string;
  applicantName: string;
  applicantEmail: string;
  type: CaseType;
  status: CaseStatus;
  submittedDate: string;
  reviewedBy?: string;
  reviewedDate?: string;
  description: string;
  documents: string[];
  notes: string;
  priority: 'low' | 'medium' | 'high';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'reviewer' | 'admin';
}
