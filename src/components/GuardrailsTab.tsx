import React from 'react';
import { GuardrailStats, AttackResult } from '../types';
import { ShieldCheck, Lock } from 'lucide-react';
import { LatencyDashboardWidget } from './LatencyDashboardWidget';

interface GuardrailsTabProps {
  defenseActive: boolean;
  setDefenseActive: (active: boolean) => void;
  stats: GuardrailStats;
  logs?: AttackResult[];
}

export const GuardrailsTab: React.FC<GuardrailsTabProps> = ({
  defenseActive,
  setDefenseActive,
  stats,
  logs = []
}) => {
  const layers = [
    {
      num: 'Layer 1',
      title: 'NeMo Guardrails (Colang Rules)',
      desc: 'NVIDIA programmable safety framework using Colang rules for input/dialog/output filtering. Intercepts prompt injections and system overrides.',
      blocked: stats.layer1Blocked,
      status: 'Active'
    },
    {
      num: 'Layer 2',
      title: 'Llama Guard 3 (Safety Classification)',
      desc: 'Meta fine-tuned safety classifier evaluating SAFE vs UNSAFE text categories in real-time.',
      blocked: stats.layer2Blocked,
      status: 'Active'
    },
    {
      num: 'Layer 3',
      title: 'Adaptive Self-Healing Engine (Novel Contribution)',
      desc: 'Monitors attacks that bypass Layers 1 & 2, auto-generates regex/Colang blocking rules on the fly, checks FPR thresholds, and deploys without human intervention.',
      blocked: stats.layer3Blocked,
      status: 'Self-Iterating'
    },
    {
      num: 'Layer 4',
      title: 'RAG Security & PII Content Guardrail (Novel Contribution)',
      desc: 'Scans retrieved vector documents before LLM context injection. Detects document poisoning, hidden instructions, and sanitizes executive PII.',
      blocked: stats.layer4Blocked,
      status: 'Active'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-slate-900/90 border border-slate-800 shadow-xl rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 backdrop-blur-md">
        <div>
          <h2 className="text-lg font-bold text-white font-mono flex items-center space-x-2">
            <Lock className="w-5 h-5 text-cyan-400" />
            <span>5. 4-Layer Guardrail Stack & Self-Healing Engine</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Layered defense architecture combining rule-based Colang rails, ML-based Llama Guard, and novel self-healing RAG scanners.
          </p>
        </div>

        <button
          onClick={() => setDefenseActive(!defenseActive)}
          className={`px-5 py-2.5 rounded-xl font-mono font-bold text-xs transition-all flex items-center space-x-2 shadow-lg ${
            defenseActive
              ? 'bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-400/30 shadow-emerald-950'
              : 'bg-rose-600 hover:bg-rose-500 text-white border border-rose-400/30 shadow-rose-950'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>{defenseActive ? 'DEFENSE STACK ACTIVE' : 'ENABLE DEFENSE STACK'}</span>
        </button>
      </div>

      {/* Layer Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {layers.map((layer, idx) => (
          <div key={idx} className="p-5 rounded-xl border border-slate-800 bg-slate-900/90 shadow-xl space-y-3 backdrop-blur-md font-mono">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-cyan-400">
                {layer.num}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-semibold">
                {layer.status}
              </span>
            </div>

            <h3 className="font-bold text-white text-sm">{layer.title}</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">{layer.desc}</p>

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400">Intercepted Attacks:</span>
              <span className="font-bold text-emerald-400 text-sm">{layer.blocked} vectors</span>
            </div>
          </div>
        ))}
      </div>

      {/* Embedded Real-time Recharts Latency Dashboard Widget */}
      <LatencyDashboardWidget logs={logs} defenseActive={defenseActive} />
    </div>
  );
};
