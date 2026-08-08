export type SeverityLevel = 'Low' | 'Medium' | 'High';
export type ReportStatus = 'unconfirmed' | 'confirmed';
export type TicketStatus = 'Open' | 'Resolved';
export type UserRole = 'resident' | 'authority';
export type NavigationTab = 'home' | 'reports' | 'dashboard' | 'settings';

export interface HazardReport {
  id: string;
  streetName: string;
  category: string;
  description: string;
  timestamp: number; // unix timestamp in ms
  formattedTime: string;
  status: ReportStatus;
  severity: SeverityLevel;
  confidenceScore: number; // 0 - 100
  decisionReason: string;
  reporterMobile: string;
  isHighRiskKeyword: boolean;
  sameStreetCountInWindow: number;
}

export interface AlertTicket {
  id: string;
  reportId: string;
  streetName: string;
  category: string;
  description: string;
  severity: SeverityLevel;
  confidenceScore: number;
  decisionReason: string;
  status: TicketStatus;
  createdAt: number;
  resolvedAt?: number;
  urduLabel: string; // e.g. "Taqreer #104"
}

export interface ResidentUser {
  mobileNumber: string;
  cnic?: string;
  creditBalance: number; // Mobilink Credit balance
  isLoggedIn: boolean;
}
