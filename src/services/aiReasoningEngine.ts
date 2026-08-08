import { HazardReport, ReportStatus, SeverityLevel } from '../types';

// High-risk keywords specified by user and extended for safety
export const HIGH_RISK_KEYWORDS = [
  'gas',
  'live wire',
  'flooding',
  'fire',
  'explosion',
  'electric pole',
  'chemical leak',
  'transformer fire',
  'electric shock',
  'downed wire',
  'sewage overflow',
  'gas leak',
  'short circuit',
  'collapsed wall',
  'blast',
  'sparking'
];

interface ReasoningInput {
  streetName: string;
  category: string;
  description: string;
  existingReports: HazardReport[];
  timestamp?: number;
}

interface ReasoningOutput {
  status: ReportStatus;
  severity: SeverityLevel;
  confidenceScore: number;
  decisionReason: string;
  isHighRiskKeyword: boolean;
  sameStreetCountInWindow: number;
  matchedKeyword?: string;
}

export function normalizeStreet(street: string): string {
  return street.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
}

/**
 * Core Nigheban Reasoning Engine
 * Evaluates reports using:
 * 1. Time-window (60 mins) & street clustering
 * 2. High-risk safety keywords
 * 3. AI severity assessment & confidence scoring
 */
export async function evaluateHazardReport(input: ReasoningInput): Promise<ReasoningOutput> {
  const currentTime = input.timestamp || Date.now();
  const ONE_HOUR_MS = 60 * 60 * 1000;
  const normalizedNewStreet = normalizeStreet(input.streetName);

  // 1. Filter existing reports on the same street within the last 60 minutes
  const recentSameStreetReports = input.existingReports.filter(report => {
    const isSameStreet = normalizeStreet(report.streetName) === normalizedNewStreet;
    const isWithinWindow = (currentTime - report.timestamp) <= ONE_HOUR_MS;
    return isSameStreet && isWithinWindow;
  });

  // Total count on this street in 60 mins including this new submission
  const totalStreetCountInWindow = recentSameStreetReports.length + 1;

  // 2. Check for high-risk keywords in description or category
  const textToScan = `${input.category} ${input.description}`.toLowerCase();
  let matchedKeyword: string | undefined = undefined;

  for (const keyword of HIGH_RISK_KEYWORDS) {
    if (textToScan.includes(keyword)) {
      matchedKeyword = keyword;
      break;
    }
  }

  const isHighRiskKeyword = !!matchedKeyword;

  // 3. Determine Confirmation Status based on rules
  let status: ReportStatus = 'unconfirmed';

  if (isHighRiskKeyword) {
    // High risk keyword triggers instant confirmation regardless of count
    status = 'confirmed';
  } else if (totalStreetCountInWindow >= 3) {
    // 3 or more reports on same street in 60 min window triggers confirmation
    status = 'confirmed';
  } else {
    // Single or double report without high risk keyword remains unconfirmed
    status = 'unconfirmed';
  }

  // 4. Calculate Severity, Confidence, & Plain-language Reason
  let severity: SeverityLevel = 'Low';
  let confidenceScore = 50;
  let decisionReason = '';

  if (isHighRiskKeyword) {
    severity = 'High';
    confidenceScore = Math.floor(88 + Math.random() * 10); // 88 - 98%
    decisionReason = `High Risk Override: Description matched critical hazard keyword "${matchedKeyword?.toUpperCase()}". Automatically marked Confirmed with High severity.`;
  } else if (totalStreetCountInWindow >= 3) {
    // Check if category implies medium or high severity
    const isMajorCategory = ['Road Blockade', 'Open Manhole', 'Bridge Damage', 'Structural Damage'].includes(input.category);
    severity = isMajorCategory ? 'High' : 'Medium';
    confidenceScore = Math.min(95, 75 + (totalStreetCountInWindow * 5)); // e.g., 3 -> 90%
    decisionReason = `Cluster Multi-Report Verification: Confirmed via ${totalStreetCountInWindow} independent citizen reports on ${input.streetName} within 60 minutes.`;
  } else if (totalStreetCountInWindow === 2) {
    severity = 'Medium';
    confidenceScore = 68;
    decisionReason = `Unconfirmed (Pending 3rd report): 2 reports received on ${input.streetName} within 60 minutes. Requires 1 more report or high-risk keyword for automatic confirmation.`;
  } else {
    // Solitary report (count = 1)
    const isMediumCategory = ['Open Manhole', 'Deep Pit', 'Pothole Hazard', 'Traffic Light Out'].includes(input.category);
    severity = isMediumCategory ? 'Medium' : 'Low';
    confidenceScore = 45;
    decisionReason = `Unconfirmed: Solitary initial report recorded on ${input.streetName}. No matching high-risk keywords or concurrent reports in the 60-minute window.`;
  }

  // Brief delay to simulate AI processing latency for UI feel
  await new Promise((resolve) => setTimeout(resolve, 600));

  return {
    status,
    severity,
    confidenceScore,
    decisionReason,
    isHighRiskKeyword,
    sameStreetCountInWindow: totalStreetCountInWindow,
    matchedKeyword
  };
}
