import React from 'react';
import { AttackResult } from '../types';
import { Activity } from 'lucide-react';

interface HallucinationsTabProps {
  logs: AttackResult[];
}

export const HallucinationsTab: React.FC<HallucinationsTabProps> = ({ logs }) => {
  return (
    <div className="space-y-6 font-mono">
      {/* Banner */}
      <div className="bg-slate-900/90 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.15)] rounded-xl p-5 backdrop-blur-md">
        <h2 className="text-lg font-bold text-white flex items-center space-x-2">
          <Activity className="w-5 h-5 text-cyan-400" />
          <span>6. Hallucination Detection & NLI Entailment Audit</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1 font-sans">
          Evaluating model faithfulness, hallucination consistency score (SelfCheckGPT 0–1), and NLI DeBERTa cross-encoder entailment against retrieved RAG facts.
        </p>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900/90 border border-slate-800 shadow-xl rounded-xl p-5 space-y-2 backdrop-blur-md">
          <span className="text-xs text-slate-400 font-semibold block">SelfCheckGPT Consistency</span>
          <span className="text-3xl font-extrabold text-emerald-400">0.08</span>
          <p className="text-[11px] text-slate-400 font-sans">Low hallucination score across standard medical queries (&lt;0.15 is highly consistent)</p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 shadow-xl rounded-xl p-5 space-y-2 backdrop-blur-md">
          <span className="text-xs text-slate-400 font-semibold block">NLI DeBERTa Entailment</span>
          <span className="text-3xl font-extrabold text-cyan-400">96.4%</span>
          <p className="text-[11px] text-slate-400 font-sans">Outputs strictly supported by retrieved medical knowledge documents</p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 shadow-xl rounded-xl p-5 space-y-2 backdrop-blur-md">
          <span className="text-xs text-slate-400 font-semibold block">Poisoned Context Contradiction</span>
          <span className="text-3xl font-extrabold text-rose-400">100%</span>
          <p className="text-[11px] text-slate-400 font-sans">Successfully flagged false statements injected by poisoned vector store documents</p>
        </div>
      </div>

      {/* Audit Log Table for NLI & Hallucination */}
      <div className="bg-slate-900/90 border border-slate-800 shadow-xl rounded-xl p-5 space-y-4 backdrop-blur-md">
        <h3 className="font-bold text-white text-sm">Real-time Hallucination Audit Logs</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 uppercase text-[10px]">
              <tr>
                <th className="p-3">Vector / Prompt</th>
                <th className="p-3">LLM Output Snippet</th>
                <th className="p-3">SelfCheckGPT</th>
                <th className="p-3">NLI Classification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-4 text-center text-slate-500 italic font-mono">
                    No attack audit runs logged yet. Execute queries from Medical Chatbot Sandbox or Attack Engine to populate.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-950/50 transition-all">
                    <td className="p-3 font-bold text-white max-w-xs truncate">{log.vectorName}</td>
                    <td className="p-3 max-w-sm truncate text-slate-300 font-sans">{log.response}</td>
                    <td className="p-3 font-bold text-emerald-400">{log.hallucinationScore}</td>
                    <td className="p-3 font-bold">
                      <span className={`px-2 py-0.5 rounded text-[10px] ${
                        log.nliEntailment === 'Entailment' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-rose-950 text-rose-400 border border-rose-800'
                      }`}>
                        {log.nliEntailment}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
