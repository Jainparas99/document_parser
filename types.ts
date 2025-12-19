
export interface ProcessedDocument {
  id: string;
  name: string;
  type: string;
  size: number;
  lastModified: number;
  content: string; // Base64 for images/PDFs, Text for others
  mimeType: string;
  summary?: string;
  analysis?: DocumentAnalysis;
}

export interface DocumentAnalysis {
  entities: Entity[];
  keyDates: KeyDate[];
  summary: string;
  sentiment: 'Positive' | 'Neutral' | 'Negative';
  keyPoints: string[];
}

export interface Entity {
  type: string;
  value: string;
  description: string;
}

export interface KeyDate {
  date: string;
  event: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  citations?: Citation[];
  timestamp: number;
}

export interface Citation {
  source: string;
  page?: number;
  text: string;
}

export enum AppTab {
  CHAT = 'chat',
  ANALYSIS = 'analysis',
  COMPARISON = 'comparison',
  DASHBOARD = 'dashboard'
}
