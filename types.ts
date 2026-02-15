
export type RiskLevel = 'Low' | 'Moderate' | 'High';
export type Language = 'en' | 'hi' | 'mr' | 'pa';

export interface User {
  name: string;
  email: string;
  phone?: string;
}

export interface RiskProfile {
  score: number;
  level: RiskLevel;
  breakdown: string[];
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  steps: string[];
  prevention: string[];
  estimatedResolution: string;
  icon: string;
}

export interface FraudReport {
  id: string;
  description: string;
  paymentMethod: string;
  timestamp: string; // ISO string
  category: string; // Predicted by AI
  confidence: number;
  aiAdvice: string;
  status: 'New' | 'Investigating' | 'Resolved';
}

export interface DashboardStats {
  totalReports: number;
  highRiskCount: number;
  topCategory: string;
  recentAlert?: string;
}

export interface CommunityPost {
  id: string;
  user: string;
  handle: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
  isLiked?: boolean;
  tags: string[];
}

export enum PaymentMethod {
  UPI = 'UPI',
  WALLET = 'Wallet',
  NET_BANKING = 'Net Banking',
  CARD = 'Credit/Debit Card',
  QR = 'QR Code',
  OTHER = 'Other'
}
