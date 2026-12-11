export type Trend = 'up' | 'down';

export interface StatMetric {
  label: string;
  icon: string;
  value: string;
  delta: number;
  trend: Trend;
  caption: string;
}

export type ActivityKind = 'booked' | 'hot-lead' | 'escalation' | 'risk';

export interface ActivityItem {
  id: number;
  kind: ActivityKind;
  title: string;
  description: string;
  time: string;
}

export interface LiveCall {
  id: number;
  name: string;
  agent: string;
  duration: string;
  confidence: number;
  color: string;
}

export interface ChartPoint {
  label: string;
  value: number;
}

export type AgentStatus = 'Deployed' | 'Draft';
export type Tone = 'orange' | 'blue' | 'teal' | 'purple' | 'red' | 'amber' | 'sky' | 'green';

export interface Agent {
  id: string;
  name: string;
  description: string;
  industry: string;
  role: string;
  status: AgentStatus;
  calls: number;
  icon: string;
  tone: Tone;
  createdBy: string;
  lastDeployed: string;
  primaryLanguage?: string;
  secondaryLanguage?: string;
  voice?: string;
}

export interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  location: string;
  created: string;
  status: 'Hot' | 'Warm' | 'Cold';
  color: string;
}

export interface TranscriptLine {
  at: string;
  speaker: 'Agent' | 'Caller';
  text: string;
}

export interface User {
  name: string;
  email: string;
}
