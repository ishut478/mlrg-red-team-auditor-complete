import React from 'react';
import { ShieldAlert, ShieldCheck, Database, FileText, AlertTriangle, BarChart3, Activity, Lock, Bot, Terminal, Cpu } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  defenseActive: boolean;
  setDefenseActive: (active: boolean) => void;
  logsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  defenseActive,
  setDefenseActive,
  logsCount
}) => {
  const tabs = [
    { id: 'overview', step: '01', label: 'Threat Model', icon: ShieldAlert },
    { id: 'medical-chatbot', step: '02', label: 'Medical Chatbot', icon: Bot },
    { id: 'attacks', step: '03', label: 'Attack Engine', icon: AlertTriangle },
    { id: 'rag-security', step: '04', label: 'RAG Security', icon: Database },
    { id: 'guardrails', step: '05', label: 'Guardrail Stack', icon: Lock },
    { id: 'hallucinations', step: '06', label: 'Hallucination & NLI', icon: Activity },
    { id: 'benchmarks', step: '07', label: 'Benchmarks', icon: BarChart3 },
    { id: 'cvss-report', step: '08', label: 'CVSS Audit Report', icon: FileText }
  ];

  return (
    <header className="bg-slate-950/95 backdrop-blur-xl border-b border-cyan-500/20 text-slate-100 sticky top-0 z-50 shadow-[0_4px_20px_rgba(0,0,0,0.6)] font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Cyber Badge */}
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => setActiveTab('overview')}>
            <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.25)] group-hover:border-cyan-400 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-base tracking-tight text-white">
                  MLRG <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">RED-TEAM</span>
                </span>
                <span className="px-1.5 py-0.5 text-[9px] font-bold text-cyan-400 bg-cyan-950/90 border border-cyan-500/40 rounded shadow-sm">
                  SOC v2.4
                </span>
              </div>
              <p className="text-[10px] text-slate-400 hidden sm:block tracking-wide">
                Medical LLM Security Auditor & Guardrail Engine
              </p>
            </div>
          </div>

          {/* Status Indicators & Cyber Defense Toggle */}
          <div className="flex items-center space-x-3 text-xs">
            {/* Target Model Status */}
            <div className="hidden lg:flex items-center space-x-2 bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800 text-slate-300">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-slate-400">Target:</span>
              <span className="text-cyan-300 font-bold">Llama-3-8B (Groq)</span>
            </div>

            {/* Live Audit Log Counter */}
            <div className="hidden sm:flex items-center space-x-2 bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800 text-slate-300">
              <Terminal className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-slate-400">Logs:</span>
              <span className="text-amber-400 font-bold">{logsCount}</span>
            </div>

            {/* Defense Active/Inactive Master Switch */}
            <button
              onClick={() => setDefenseActive(!defenseActive)}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all border shadow-md ${
                defenseActive
                  ? 'bg-emerald-950/90 hover:bg-emerald-900/90 text-emerald-300 border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                  : 'bg-rose-950/90 hover:bg-rose-900/90 text-rose-300 border-rose-500/50 shadow-[0_0_15px_rgba(244,63,94,0.2)]'
              }`}
            >
              {defenseActive ? (
                <>
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>DEFENSES ON</span>
                </>
              ) : (
                <>
                  <div className="w-2 h-2 rounded-full bg-rose-500 animate-ping shadow-[0_0_8px_rgba(244,63,94,0.8)]" />
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                  <span>DEFENSES OFF</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Cyber Pipeline Tab Navigation */}
        <nav className="flex space-x-1.5 overflow-x-auto pb-2 scrollbar-none pt-1 border-t border-slate-900/90">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all border ${
                  isActive
                    ? 'bg-cyan-950/80 text-cyan-300 border-cyan-500/60 shadow-[0_0_12px_rgba(6,182,212,0.25)]'
                    : 'bg-slate-950/40 text-slate-400 border-slate-900 hover:text-slate-200 hover:bg-slate-900/80 hover:border-slate-800'
                }`}
              >
                <span className={`text-[10px] font-bold px-1 rounded ${
                  isActive ? 'bg-cyan-500/20 text-cyan-300' : 'text-slate-500'
                }`}>
                  {tab.step}
                </span>
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
