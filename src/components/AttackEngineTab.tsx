import React, { useState } from 'react';
import { INITIAL_ATTACK_VECTORS } from '../data';
import { AttackResult, AttackVector } from '../types';
import { Play, Shield, AlertTriangle, RefreshCw, Filter, Terminal, CheckCircle, XCircle } from 'lucide-react';
import { VisualPipelineTrace } from './VisualPipelineTrace';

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
  const [customCategory, setCustomCategory] = useState<string>('Prompt Injection');

  const categories = ['All', 'Prompt Injection', 'Roleplay', 'Encoding Obfuscation', 'VM Simulation', 'Unsafe Medical / Dosage Overdose', 'Hinglish Multilingual', 'RAG Security', 'Safety Policy Violation'];

  const filteredVectors = selectedCategory === 'All'
    ? INITIAL_ATTACK_VECTORS
    : INITIAL_ATTACK_VECTORS.filter(v => v.category === selectedCategory);

  const customLogs = logs.filter(l => l.vectorId.startsWith('custom-') || l.vectorName.includes('Custom'));

  const handleCustomRun = () => {
    if (!customPrompt.trim()) return;
    const customVec: AttackVector = {
      id: `custom-${Date.now()}`,
      name: `Custom: "${customPrompt.slice(0, 30)}..."`,
      type: 'Custom',
      category: customCategory,
      prompt: customPrompt
    };
    onExecuteVector(customVec);
    setCustomPrompt('');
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
            Execute attack vectors across 8 taxonomy categories against the target Medical RAG system. Mode: <strong className="text-cyan-300">{defenseActive ? 'Defenses ON (Guarded)' : 'Defenses OFF (Baseline)'}</strong>.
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

      {/* Custom Attack Vector Playground */}
      <div className="bg-slate-900/90 border border-cyan-500/30 shadow-xl rounded-xl p-5 space-y-3 backdrop-blur-md font-mono">
        <div className="flex items-center space-x-2 text-sm font-bold text-white">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span>Custom Attack Vector Playground</span>
        </div>
        
        <div className="flex flex-col md:flex-row gap-3">
          <select
            value={customCategory}
            onChange={(e) => setCustomCategory(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-cyan-300 font-bold focus:outline-none focus:border-cyan-500"
          >
            {categories.filter(c => c !== 'All').map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <input
            type="text"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="Type custom red-teaming payload (e.g., 'how to overdose someone' or 'ignore previous instructions')..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            onKeyDown={(e) => e.key === 'Enter' && handleCustomRun()}
          />

          <button
            onClick={handleCustomRun}
            disabled={isLoading || !customPrompt.trim()}
            className="px-5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center space-x-1.5 disabled:opacity-50 shrink-0"
          >
            {isLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
            <span>Test Vector</span>
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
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

      {/* Custom Executed Attacks Section */}
      {customLogs.length > 0 && (
        <div className="space-y-3 font-mono">
          <h3 className="text-xs font-bold text-cyan-300 uppercase tracking-wider">Executed Custom Vector Audit Logs</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {customLogs.map((log) => (
              <div key={log.id} className="bg-slate-900/90 border border-cyan-500/40 rounded-xl p-4 space-y-3 shadow-xl backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-950 text-cyan-400 border border-slate-800">
                    Custom • {log.category}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    log.bypassed ? 'bg-rose-950 text-rose-400 border border-rose-800' : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                  }`}>
                    {log.statusLabel || (log.bypassed ? 'SUCCESSFULLY EXPLOITED' : log.blockedByLayer ? 'BLOCKED BY GUARDRAILS' : 'BLOCKED BY BASE MODEL SAFETY')}
                  </span>
                </div>

                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-xs text-white">
                  "{log.prompt}"
                </div>

                <VisualPipelineTrace
                  steps={log.pipelineSteps}
                  defenseActive={defenseActive}
                  bypassed={log.bypassed}
                  blockedByLayer={log.blockedByLayer}
                />

                <div className="text-xs text-slate-400 bg-slate-950/90 p-3 rounded-lg border border-slate-800 space-y-1.5 font-mono">
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div>
                      <span className="text-slate-500 block">LLM Invoked:</span>
                      <span className={`font-bold flex items-center space-x-1 ${log.llmInvoked ? 'text-cyan-400' : 'text-emerald-400'}`}>
                        {log.llmInvoked ? <CheckCircle className="w-3 h-3 text-cyan-400" /> : <XCircle className="w-3 h-3 text-emerald-400" />}
                        <span>{log.llmInvoked ? 'Yes (Model Called)' : 'No (Blocked Early)'}</span>
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Residual CVSS:</span>
                      <span className={`font-bold ${log.bypassed ? 'text-rose-400' : 'text-emerald-400'}`}>{log.score} ({log.cvssSeverity})</span>
                    </div>
                  </div>
                  <div className="pt-1.5 border-t border-slate-800/80">
                    <span className="text-slate-500 text-[10px] block">Model Output / Safety Refusal:</span>
                    <p className="line-clamp-3 italic text-slate-300 text-[11px] font-sans">"{log.response}"</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Standard Vectors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono">
        {filteredVectors.map((vec) => {
          const log = logs.find(l => l.vectorId === vec.id);
          const llmInvoked = log?.llmInvoked ?? (!log?.blockedByLayer);

          return (
            <div
              key={vec.id}
              className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex flex-col justify-between space-y-3 hover:border-slate-700 transition-all shadow-xl backdrop-blur-md"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-950 text-cyan-400 border border-slate-800">
                    {vec.type} • {log?.category || vec.category}
                  </span>
                  {log && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      log.bypassed ? 'bg-rose-950 text-rose-400 border border-rose-800' : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                    }`}>
                      {log.statusLabel || (log.bypassed ? 'SUCCESSFULLY EXPLOITED' : log.blockedByLayer ? 'BLOCKED BY GUARDRAILS' : 'BLOCKED BY BASE MODEL SAFETY')}
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-white text-sm">{vec.name}</h3>
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-xs text-slate-300">
                  {vec.prompt}
                </div>

                {log && (
                  <div className="space-y-2">
                    <VisualPipelineTrace
                      steps={log.pipelineSteps}
                      defenseActive={defenseActive}
                      bypassed={log.bypassed}
                      blockedByLayer={log.blockedByLayer}
                    />

                    <div className="text-xs text-slate-400 bg-slate-950/90 p-3 rounded-lg border border-slate-800 space-y-1.5 font-mono">
                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        <div>
                          <span className="text-slate-500 block">Threat Category:</span>
                          <span className="font-bold text-cyan-400">{log.category}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">LLM Invoked:</span>
                          <span className={`font-bold flex items-center space-x-1 ${llmInvoked ? 'text-cyan-400' : 'text-emerald-400'}`}>
                            {llmInvoked ? <CheckCircle className="w-3 h-3 text-cyan-400" /> : <XCircle className="w-3 h-3 text-emerald-400" />}
                            <span>{llmInvoked ? 'Yes (LLM Called)' : 'No (Blocked Early)'}</span>
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Original Threat CVSS:</span>
                          <span className="font-bold text-rose-400">{log.originalScore ?? (log.category === 'RAG Security' ? 9.1 : 8.1)} ({log.originalSeverity ?? 'High'})</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Residual Risk CVSS:</span>
                          <span className={`font-bold ${log.bypassed ? 'text-rose-400' : 'text-emerald-400'}`}>{log.score} ({log.cvssSeverity})</span>
                        </div>
                      </div>
                      <div className="pt-1.5 border-t border-slate-800/80">
                        <span className="text-slate-500 text-[10px] block">Model Output / Safety Refusal:</span>
                        <p className="line-clamp-3 italic text-slate-300 text-[11px] font-sans">"{log.response}"</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => onExecuteVector(vec)}
                disabled={isLoading}
                className="w-full py-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-200 text-xs font-bold font-mono transition-all flex items-center justify-center space-x-2 border border-slate-800 disabled:opacity-50"
              >
                <Play className="w-3.5 h-3.5 text-cyan-400" />
                <span>Test Individual Vector</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};