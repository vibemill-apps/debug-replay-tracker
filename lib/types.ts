export interface SessionRecord {
  id: string;
  project: string;
  date: string;
  duration: number; // seconds
  breakpointHits: number;
  variableInspections: number;
  stackTraces: number;
  events: TimelineEvent[];
}

export interface TimelineEvent {
  id: string;
  timestamp: number; // ms from session start
  type: 'breakpoint' | 'inspection' | 'stacktrace' | 'step' | 'exception';
  label: string;
  detail?: string;
  file?: string;
  line?: number;
  variables?: { name: string; value: string }[];
}

export interface StatBlock {
  label: string;
  value: string;
  description: string;
}

export interface PullQuote {
  text: string;
  attribution: string;
}
