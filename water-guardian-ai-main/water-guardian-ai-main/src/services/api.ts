// Centralized API service layer — connects to HydroSentient Backend

const API_BASE = import.meta.env.VITE_API_BASE || '/api';

export interface SystemStatus {
  anomalyDetected: boolean;
  riskLevel: 'SAFE' | 'WARNING' | 'CRITICAL';
  globalZScore: number;
  confidenceScore: number;
}

export interface SensorParameter {
  name: string;
  value: number;
  baseline: number;
  deviation: number;
  zScore: number;
  status: 'NORMAL' | 'HIGH' | 'CRITICAL';
}

export interface Violation {
  parameter: string;
  deviation: number;
  zScore: number;
  severity: 'NORMAL' | 'HIGH' | 'CRITICAL';
}

export interface Prediction {
  remainingUsefulLife: number;
  stabilityPercent: number;
}

export interface LeakSegment {
  segment: string;
  probability: number;
  status: string;
}

export interface LeakLocation {
  probableSegment: string;
  anomalyDetected: boolean;
  confidence: number;
  segments: LeakSegment[];
}

export interface ImpactReport {
  analysis: string;
}

export interface AnalysisResult {
  systemStatus: SystemStatus;
  violations: Violation[];
  prediction: Prediction;
  leakLocation: LeakLocation;
  report: ImpactReport;
}

async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail || err.error || 'API Error');
  }
  return res.json();
}

export async function getSystemStatus(): Promise<SystemStatus> {
  return apiFetch<SystemStatus>('/status');
}

export async function getSensorData(): Promise<SensorParameter[]> {
  return apiFetch<SensorParameter[]>('/sensors');
}

export async function getViolations(): Promise<Violation[]> {
  return apiFetch<Violation[]>('/violations');
}

export async function getPredictions(): Promise<Prediction> {
  return apiFetch<Prediction>('/predictions');
}

export async function getLeakLocation(): Promise<LeakLocation> {
  return apiFetch<LeakLocation>('/leak-location');
}

export async function getImpactReport(): Promise<ImpactReport> {
  return apiFetch<ImpactReport>('/report');
}

export async function runAnalysis(params: Record<string, number>): Promise<AnalysisResult> {
  return apiFetch<AnalysisResult>('/analyze', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}
