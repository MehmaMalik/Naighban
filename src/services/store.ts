import { HazardReport, AlertTicket, ResidentUser, SeverityLevel } from '../types';
import { evaluateHazardReport } from './aiReasoningEngine';
import confetti from 'canvas-confetti';

// In-Memory Data Store (No localStorage / sessionStorage used for Capacitor safety)

let currentUser: ResidentUser = {
  mobileNumber: '+92 300 8765432',
  cnic: '35202-1234567-1',
  creditBalance: 450, // Initial Mobilink mock credit balance matching Home design (450)
  isLoggedIn: true
};

let reports: HazardReport[] = [
  {
    id: 'rep-101',
    streetName: 'Sector G-11, Islamabad',
    category: 'Suspicious Activity Reported',
    description: 'Unattended suspicious vehicle parked near community center block.',
    timestamp: Date.now() - (10 * 60 * 1000), // 10 mins ago
    formattedTime: '10 mins ago',
    status: 'unconfirmed',
    severity: 'Medium',
    confidenceScore: 65,
    decisionReason: 'Unconfirmed: Solitary initial report recorded on Sector G-11. Pending verification count.',
    reporterMobile: '+92 300 9991122',
    isHighRiskKeyword: false,
    sameStreetCountInWindow: 1
  },
  {
    id: 'rep-102',
    streetName: 'Blue Area, Islamabad',
    category: 'Fire in Commercial Area',
    description: 'Active electrical transformer fire emitting smoke in main Blue Area plaza.',
    timestamp: Date.now() - (25 * 60 * 1000), // 25 mins ago
    formattedTime: '25 mins ago',
    status: 'confirmed',
    severity: 'High',
    confidenceScore: 96,
    decisionReason: 'High Risk Override: Description matched critical hazard keyword "FIRE". Automatically marked Confirmed with High severity.',
    reporterMobile: '+92 321 4443322',
    isHighRiskKeyword: true,
    sameStreetCountInWindow: 1
  },
  {
    id: 'rep-103',
    streetName: 'Kashmir Highway',
    category: 'Road Blockage Cleared',
    description: 'Debris from landslide cleared by emergency rescue squad. Traffic moving normally.',
    timestamp: Date.now() - (60 * 60 * 1000), // 1 hour ago
    formattedTime: '1 hour ago',
    status: 'confirmed',
    severity: 'Low',
    confidenceScore: 90,
    decisionReason: 'Confirmed & Cleared: Road hazard resolved by field emergency teams.',
    reporterMobile: '+92 333 5556677',
    isHighRiskKeyword: false,
    sameStreetCountInWindow: 3
  }
];

let tickets: AlertTicket[] = [
  {
    id: 'TCK-901',
    reportId: 'rep-102',
    streetName: 'Blue Area, Islamabad',
    category: 'Fire in Commercial Area',
    description: 'Active electrical transformer fire emitting smoke in main Blue Area plaza.',
    severity: 'High',
    confidenceScore: 96,
    decisionReason: 'High Risk Override: Description matched critical hazard keyword "FIRE". Automatically marked Confirmed with High severity.',
    status: 'Open',
    createdAt: Date.now() - (25 * 60 * 1000),
    urduLabel: 'Taqreer #901 / Ticket'
  },
  {
    id: 'TCK-902',
    reportId: 'rep-101',
    streetName: 'Sector G-11, Islamabad',
    category: 'Suspicious Activity Reported',
    description: 'Unattended suspicious vehicle parked near community center block.',
    severity: 'Medium',
    confidenceScore: 65,
    decisionReason: 'Unconfirmed: Solitary initial report recorded on Sector G-11.',
    status: 'Open',
    createdAt: Date.now() - (10 * 60 * 1000),
    urduLabel: 'Taqreer #902 / Ticket'
  },
  {
    id: 'TCK-903',
    reportId: 'rep-103',
    streetName: 'Kashmir Highway',
    category: 'Road Blockage Cleared',
    description: 'Debris from landslide cleared by emergency rescue squad. Traffic moving normally.',
    severity: 'Low',
    confidenceScore: 90,
    decisionReason: 'Confirmed & Cleared: Road hazard resolved by field emergency teams.',
    status: 'Resolved',
    createdAt: Date.now() - (60 * 60 * 1000),
    resolvedAt: Date.now() - (20 * 60 * 1000),
    urduLabel: 'Taqreer #903 / Ticket'
  }
];

// Observer subscribers pattern for state updates
type Listener = () => void;
const listeners: Set<Listener> = new Set();

export function subscribeToStore(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notifyStoreChange() {
  listeners.forEach(l => l());
}

// Getters
export function getCurrentUser(): ResidentUser {
  return { ...currentUser };
}

export function getReports(): HazardReport[] {
  return [...reports];
}

export function getTickets(): AlertTicket[] {
  const severityWeight: Record<SeverityLevel, number> = {
    High: 3,
    Medium: 2,
    Low: 1
  };

  return [...tickets].sort((a, b) => {
    if (a.status !== b.status) {
      return a.status === 'Open' ? -1 : 1;
    }
    const weightDiff = severityWeight[b.severity] - severityWeight[a.severity];
    if (weightDiff !== 0) return weightDiff;
    return b.createdAt - a.createdAt;
  });
}

// Actions
export function loginUser(mobileNumber: string, cnic?: string) {
  currentUser = {
    mobileNumber: mobileNumber || '+92 300 1234567',
    cnic: cnic || '35202-1234567-1',
    creditBalance: currentUser.creditBalance > 0 ? currentUser.creditBalance : 450,
    isLoggedIn: true
  };
  notifyStoreChange();
}

export function logoutUser() {
  currentUser = {
    ...currentUser,
    isLoggedIn: false
  };
  notifyStoreChange();
}

export async function submitReport(streetName: string, category: string, description: string) {
  const timestamp = Date.now();
  const dateObj = new Date(timestamp);
  const formattedTime = 'Just now';

  const evaluation = await evaluateHazardReport({
    streetName,
    category,
    description,
    existingReports: reports,
    timestamp
  });

  const reportId = `rep-${Math.floor(100 + Math.random() * 900)}`;

  const newReport: HazardReport = {
    id: reportId,
    streetName,
    category,
    description,
    timestamp,
    formattedTime,
    status: evaluation.status,
    severity: evaluation.severity,
    confidenceScore: evaluation.confidenceScore,
    decisionReason: evaluation.decisionReason,
    reporterMobile: currentUser.mobileNumber,
    isHighRiskKeyword: evaluation.isHighRiskKeyword,
    sameStreetCountInWindow: evaluation.sameStreetCountInWindow
  };

  reports = [newReport, ...reports];

  if (evaluation.status === 'confirmed') {
    const ticketId = `TCK-${Math.floor(100 + Math.random() * 900)}`;
    const newTicket: AlertTicket = {
      id: ticketId,
      reportId: newReport.id,
      streetName: newReport.streetName,
      category: newReport.category,
      description: newReport.description,
      severity: newReport.severity,
      confidenceScore: newReport.confidenceScore,
      decisionReason: newReport.decisionReason,
      status: 'Open',
      createdAt: timestamp,
      urduLabel: `Taqreer #${ticketId.replace('TCK-', '')} / Ticket`
    };
    tickets = [newTicket, ...tickets];
  }

  // Reward resident with 10 Mobilink credits
  currentUser = {
    ...currentUser,
    creditBalance: currentUser.creditBalance + 10
  };

  try {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#004D40', '#00796B', '#F59E0B', '#10B981']
    });
  } catch (e) {
    // fallback
  }

  notifyStoreChange();

  return {
    report: newReport,
    creditsAwarded: 10,
    newBalance: currentUser.creditBalance
  };
}

export function resolveTicket(ticketId: string) {
  tickets = tickets.map(t => {
    if (t.id === ticketId) {
      return {
        ...t,
        status: 'Resolved',
        resolvedAt: Date.now()
      };
    }
    return t;
  });
  notifyStoreChange();
}

export function resetDemoData() {
  currentUser.creditBalance = 450;
  notifyStoreChange();
}
