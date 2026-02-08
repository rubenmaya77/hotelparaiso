
export type Role = 'user' | 'assistant' | 'system';

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: number;
  tokens?: number;
}

export interface ChatConfig {
  model: string;
  systemInstruction: string;
  temperature: number;
  maxOutputTokens: number;
  topP: number;
  topK: number;
  thinkingBudget: number;
}

export interface TokenStats {
  promptTokens: number;
  candidatesTokens: number;
  totalTokens: number;
}

export interface ModelOption {
  id: string;
  name: string;
  description: string;
  capabilities: string[];
}
