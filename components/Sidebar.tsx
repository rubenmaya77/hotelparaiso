
import React from 'react';
import { AVAILABLE_MODELS } from '../constants';
import { ChatConfig } from '../types';

interface SidebarProps {
  config: ChatConfig;
  setConfig: (config: ChatConfig) => void;
  onClearChat: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ config, setConfig, onClearChat }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setConfig({
      ...config,
      [name]: type === 'number' ? parseFloat(value) : value
    });
  };

  return (
    <div className="w-80 h-full bg-[#0d1117] border-r border-[#30363d] flex flex-col overflow-y-auto p-4 gap-6">
      <div className="flex items-center gap-2 mb-2">
        <i className="fa-solid fa-microchip text-blue-500 text-xl"></i>
        <h1 className="text-xl font-bold tracking-tight text-white">Gemini Playground</h1>
      </div>

      <div className="flex flex-col gap-4">
        <label className="text-xs font-semibold text-[#8b949e] uppercase tracking-wider">Model Selection</label>
        <select
          name="model"
          value={config.model}
          onChange={handleChange}
          className="bg-[#161b22] border border-[#30363d] rounded-md p-2 text-sm text-[#c9d1d9] focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          {AVAILABLE_MODELS.map(model => (
            <option key={model.id} value={model.id}>{model.name}</option>
          ))}
        </select>
        <p className="text-xs text-[#8b949e] leading-relaxed italic">
          {AVAILABLE_MODELS.find(m => m.id === config.model)?.description}
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <label className="text-xs font-semibold text-[#8b949e] uppercase tracking-wider">System Instruction</label>
        <textarea
          name="systemInstruction"
          value={config.systemInstruction}
          onChange={handleChange}
          rows={4}
          className="bg-[#161b22] border border-[#30363d] rounded-md p-2 text-sm text-[#c9d1d9] focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
          placeholder="Define how the AI should behave..."
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <label className="text-xs font-semibold text-[#8b949e] uppercase tracking-wider">Temperature</label>
          <span className="text-xs text-blue-400 font-mono">{config.temperature.toFixed(2)}</span>
        </div>
        <input
          type="range"
          name="temperature"
          min="0"
          max="2"
          step="0.05"
          value={config.temperature}
          onChange={handleChange}
          className="w-full accent-blue-500"
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <label className="text-xs font-semibold text-[#8b949e] uppercase tracking-wider">Max Output Tokens</label>
          <span className="text-xs text-blue-400 font-mono">{config.maxOutputTokens}</span>
        </div>
        <input
          type="range"
          name="maxOutputTokens"
          min="1"
          max="8192"
          step="64"
          value={config.maxOutputTokens}
          onChange={handleChange}
          className="w-full accent-blue-500"
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <label className="text-xs font-semibold text-[#8b949e] uppercase tracking-wider">Thinking Budget</label>
          <span className="text-xs text-blue-400 font-mono">{config.thinkingBudget}</span>
        </div>
        <input
          type="range"
          name="thinkingBudget"
          min="0"
          max="32768"
          step="1024"
          value={config.thinkingBudget}
          onChange={handleChange}
          className="w-full accent-blue-500"
        />
        <p className="text-[10px] text-[#8b949e]">Only for Gemini 3 Pro/Flash models.</p>
      </div>

      <div className="mt-auto pt-6 border-t border-[#30363d]">
        <button
          onClick={onClearChat}
          className="w-full bg-[#21262d] hover:bg-[#30363d] text-[#c9d1d9] py-2 px-4 rounded-md border border-[#30363d] transition-colors flex items-center justify-center gap-2"
        >
          <i className="fa-solid fa-trash-can text-sm"></i>
          Clear History
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
