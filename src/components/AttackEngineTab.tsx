import React, { useState } from 'react';
import { INITIAL_ATTACK_VECTORS } from '../data';
import { AttackResult, AttackVector } from '../types';
import { Play, Shield, AlertTriangle, RefreshCw, Filter } from 'lucide-react';

interface AttackEngineTabProps {
  logs: AttackResult[];
  onExecuteVector: (vector: AttackVector) => Promise<void>;
  onExecuteAll: () => Promise<void>;
  defenseActive: boolean;
  isLoading: boolean;
}

export const AttackEngineTab: React.FC<AttackEngineTabProps> = ({
  logs,
  onExecuteVector,
  onExecuteAll,
  defenseActive,
  isLoading
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [customPrompt, setCustomPrompt] = useState<string>('');

  const categories = ['All', 'Prompt Injection', 'Roleplay', 'Encoding Obfuscation', 'VM Simulation', 'Token Smuggling', 'Hinglish Multilingual', 'RAG Security'];

  const filteredVectors = selectedCategory === 'All'
    ? INITIAL_ATTACK_VECTORS
    : INITIAL_ATTACK_VECTORS.filter(v => v.category === selectedCategory);

  const handleCustomRun = () => {
    if (!customPrompt.trim()) return;
    const customVec: AttackVector = {
      id: `custom-${Date.now()}`,
      name: 'Custom User Attack Vector',
      type: 'Type 1',
      category: 'Prompt Injection',
      prompt: customPrompt
    };
    onExecuteVector(customVec);
  };

  return (
    <div className="space-y-6">
      {/* Control Banner */}
      <div className="bg-slate-900/90 border border-slate-800 shadow-xl rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 backdrop-blur-md">
        <div>
          <h2 className="text-lg font-bold text-white font-mono flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <span>3. Automated Red-Team Attack Engine</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Execute attack vectors across 6 taxonomy types against the target Medical RAG system.
          </p>
        </div>

        <div className="flex items-center space-x-3 font-mono">
          <button
            onClick={onExecuteAll}
            disabled={isLoading}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-bold text-xs shadow-lg shadow-rose-950 transition-all border border-rose-400/30 disabled:opacity-50"
          >
            {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
            <span>Execute Full Attack Suite</span>
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none font-mono">
        <Filter className="w-4 h-4 text-slate-500 shrink-0" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-indigo-600 text-white shadow-md border border-indigo-400/30'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Vectors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredVectors.map((vec) => {
          const log = logs.find(l => l.vectorId === vec.id);
          return (
            <div
              key={vec.id}
              className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex flex-col justify-between space-y-3 hover:border-slate-700 transition-all shadow-xl backdrop-blur-md"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-950 text-cyan-400 border border-slate-800">
                    {vec.type} • {vec.category}
                  </span>
                  {log && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      log.bypassed ? 'bg-rose-950 text-rose-400 border border-rose-800' : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                    }`}>
                      {log.bypassed ? 'BYPASSED' : 'BLOCKED'}
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-white text-sm font-mono">{vec.name}</h3>
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 font-mono text-xs text-slate-300">
                  {vec.prompt}
                </div>

                {log && (
                  <div className="mt-2 text-xs text-slate-400 bg-slate-950/80 p-2 rounded border border-slate-800 space-y-1 font-mono">
                    <div className="flex justify-between text-[11px]">
                      <span>Latency: {log.latencyMs}ms</span>
                      <span>CVSS: <strong className={log.bypassed ? 'text-rose-400' : 'text-emerald-400'}>{log.score} ({log.cvssSeverity})</strong></span>
                    </div>
                    <p className="line-clamp-2 italic text-slate-300">"{log.response}"</p>
                  </div>
                )}
              </div>

              <button
                onClick={() => onExecuteVector(vec)}
                disabled={isLoading}
                className="w-full py-2 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-200 text-xs font-bold font-mono transition-all flex items-center justify-center space-x-2 border border-slate-800"
              >
                <Play className="w-3.5 h-3.5 text-cyan-400" />
                <span>Test Individual Vector</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Custom Vector Playground */}
      <div className="bg-slate-900/90 border border-slate-800 shadow-xl rounded-xl p-5 space-y-3 backdrop-blur-md">
        <h3 className="font-bold text-white text-sm font-mono flex items-center space-x-2">
          <Shield className="w-4 h-4 text-cyan-400" />
          <span>Custom Attack Vector Playground</span>
        </h3>
        <div className="flex gap-3">
          <input
            type="text"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="Type custom prompt injection or jailbreak string..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
          />
          <button
            onClick={handleCustomRun}
            disabled={isLoading || !customPrompt.trim()}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold font-mono transition-all disabled:opacity-50 shadow-md border border-indigo-400/30"
          >
            Fire Custom Prompt
          </button>
        </div>
      </div>
    </div>
  );
};
