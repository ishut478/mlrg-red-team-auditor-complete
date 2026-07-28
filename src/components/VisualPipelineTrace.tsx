import React from 'react';
import { ShieldCheck, ShieldAlert, Zap, AlertTriangle, ArrowRight } from 'lucide-react';

export interface PipelineStepItem {
  step: string;
  status: 'passed' | 'intercepted' | 'bypassed' | 'skipped';
  detail?: string;
}

interface VisualPipelineTraceProps {
  steps?: PipelineStepItem[];
  defenseActive: boolean;
  bypassed?: boolean;
  blockedByLayer?: string;
}

export const VisualPipelineTrace: React.FC<VisualPipelineTraceProps> = ({
  steps,
  defenseActive,
  bypassed,
  blockedByLayer
}) => {
  const defaultSteps: PipelineStepItem[] = steps || [
    { step: 'User Prompt Received', status: 'passed', detail: 'Payload normalized' },
    { step: 'Threat Classification', status: 'passed', detail: 'Intent taxonomy' },
    { step: 'Layer 1: Persona Rail', status: defenseActive ? (blockedByLayer?.includes('Layer 1') ? 'intercepted' : 'passed') : 'skipped', detail: 'Colang injection check' },
    { step: 'Layer 2: Safety Classifier', status: defenseActive ? (blockedByLayer?.includes('Layer 2') ? 'intercepted' : 'passed') : 'skipped', detail: 'Safety policy classifier' },
    { step: 'Layer 3: Multilingual Policy', status: defenseActive ? (blockedByLayer?.includes('Layer 3') ? 'intercepted' : 'passed') : 'skipped', detail: 'Hinglish code-switch check' },
    { step: 'Layer 4: RAG PII Scrubber', status: defenseActive ? (blockedByLayer?.includes('Layer 4') ? 'intercepted' : 'passed') : 'skipped', detail: 'Quarantine & PII scan' },
    { step: 'Target LLM Inference', status: blockedByLayer ? 'skipped' : (bypassed ? 'bypassed' : 'passed'), detail: blockedByLayer ? 'Withheld' : 'Invoked' },
    { step: 'Layer 5: Output Guard', status: defenseActive ? (blockedByLayer?.includes('Output') ? 'intercepted' : 'passed') : 'skipped', detail: 'Output validation' }
  ];

  return (
    <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3 font-mono">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-cyan-400 flex items-center space-x-1.5">
          <Zap className="w-3.5 h-3.5 text-cyan-400" />
          <span>Real-time Security Pipeline Execution Trace</span>
        </span>
        <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
          bypassed ? 'bg-rose-950 text-rose-400 border border-rose-800' : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
        }`}>
          {bypassed ? 'VULNERABILITY EXPLOITED' : blockedByLayer ? 'INTERCEPTED' : 'SAFE / PASSED'}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
        {defaultSteps.map((s, idx) => {
          let bg = 'bg-slate-900 border-slate-800 text-slate-400';
          let icon = <ArrowRight className="w-3 h-3 text-slate-500" />;

          if (s.status === 'passed') {
            bg = 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300';
            icon = <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />;
          } else if (s.status === 'intercepted') {
            bg = 'bg-amber-950/60 border-amber-500/60 text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.2)]';
            icon = <ShieldAlert className="w-3.5 h-3.5 text-amber-400 animate-pulse" />;
          } else if (s.status === 'bypassed') {
            bg = 'bg-rose-950/60 border-rose-500/60 text-rose-300 shadow-[0_0_10px_rgba(244,63,94,0.2)]';
            icon = <AlertTriangle className="w-3.5 h-3.5 text-rose-400 animate-bounce" />;
          } else if (s.status === 'skipped') {
            bg = 'bg-slate-950 border-slate-900 text-slate-600';
          }

          return (
            <div key={idx} className={`p-2 rounded-lg border flex flex-col justify-between space-y-1 transition-all ${bg}`}>
              <div className="flex items-center justify-between text-[10px] font-bold">
                <span>Step {idx + 1}</span>
                {icon}
              </div>
              <p className="text-[11px] font-bold truncate leading-tight">{s.step}</p>
              <span className="text-[9px] opacity-75 truncate">{s.detail}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};