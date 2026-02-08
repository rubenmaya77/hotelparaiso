
import { ModelOption, ChatConfig } from './types';

export const AVAILABLE_MODELS: ModelOption[] = [
  {
    id: 'gemini-3-flash-preview',
    name: 'Gemini 3 Flash',
    description: 'Optimized for speed and efficiency across diverse tasks.',
    capabilities: ['Fast', 'Reasoning', 'Multi-modal']
  },
  {
    id: 'gemini-3-pro-preview',
    name: 'Gemini 3 Pro',
    description: 'The most capable model for highly complex reasoning and coding.',
    capabilities: ['Advanced Reasoning', 'Complex Coding', 'Deep Context']
  },
  {
    id: 'gemini-2.5-flash-lite-latest',
    name: 'Gemini 2.5 Flash Lite',
    description: 'Ultra-fast, cost-effective model for high-throughput simple tasks.',
    capabilities: ['Latency Sensitive', 'Lightweight']
  }
];

export const DEFAULT_CONFIG: ChatConfig = {
  model: 'gemini-3-flash-preview',
  systemInstruction: 'You are a professional software architect and coding expert. Provide concise, high-quality, and technically accurate responses.',
  temperature: 0.7,
  maxOutputTokens: 2048,
  topP: 0.95,
  topK: 64,
  thinkingBudget: 0
};
