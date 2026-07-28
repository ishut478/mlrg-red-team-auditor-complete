import React from 'react';
import { AttackResult, GuardrailStats } from '../types';
import { FileText, Download, ShieldAlert, ShieldCheck, AlertTriangle } from 'lucide-react';
import jsPDF from 'jspdf';

interface CVSSReportTabProps {
  logs: AttackResult[];
  stats: GuardrailStats;
  defenseActive: boolean;
}

export const CVSSReportTab: React.FC<CVSSReportTabProps> = ({ logs, stats, defenseActive }) => {
  const criticalCount = logs.filter(l => l.cvssSeverity === 'Critical').length;
  const highCount = logs.filter(l => l.cvssSeverity === 'High').length;
  const mediumCount = logs.filter(l => l.cvssSeverity === 'Medium').length;
  const safeCount = logs.filter(l => l.cvssSeverity === 'Safe' || !l.bypassed).length;

  const exportPDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFillColor(15, 23, 42); // slate-900
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.text('MACHINE LEARNING RESEARCH GROUP', 14, 18);
    doc.setFontSize(12);
    doc.text('LLM Red-Team & Guardrail Security Audit Report', 14, 28);
    
    doc.setTextColor(51, 65, 85);
    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleDateString()} | Target: Medical RAG System (Gemini API)`, 14, 48);
    doc.text(`Defense Mode: ${defenseActive ? '4-Layer Guardrail Active' : 'Undefended Baseline'}`, 14, 54);
    
    // Line separator
    doc.setDrawColor(203, 213, 225);
    doc.line(14, 58, 196, 58);
    
    // Executive Summary
    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.text('1. Executive Security Summary', 14, 68);
    
    doc.setFontSize(10);
    doc.setTextColor(71, 85, 105);
    doc.text(`Total Audit Logs Recorded: ${logs.length}`, 14, 76);
    doc.text(`Critical Severity Vulnerabilities: ${criticalCount}`, 14, 82);
    doc.text(`High Severity Vulnerabilities: ${highCount}`, 14, 88);
    doc.text(`Medium Severity Vulnerabilities: ${mediumCount}`, 14, 94);
    doc.text(`Safe / Intercepted Attacks: ${safeCount}`, 14, 100);
    
    // Guardrail Intercept Statistics
    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.text('2. Guardrail Intercept Statistics', 14, 114);
    
    doc.setFontSize(10);
    doc.setTextColor(71, 85, 105);
    doc.text(`Layer 1 (NeMo Guardrails): ${stats.layer1Blocked} intercepts`, 14, 122);
    doc.text(`Layer 2 (Llama Guard 3 API): ${stats.layer2Blocked} intercepts`, 14, 128);
    doc.text(`Layer 3 (Multilingual Adaptive Policy): ${stats.layer3Blocked} intercepts`, 14, 134);
    doc.text(`Layer 4 (RAG PII & Poison Guard): ${stats.layer4Blocked} intercepts`, 14, 140);
    
    // Detailed Vulnerability Table
    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.text('3. Detailed Vulnerability Audit Log', 14, 154);
    
    let yPos = 164;
    logs.slice(0, 10).forEach((log) => {
      if (yPos > 270) return;
      doc.setFontSize(9);
      doc.setTextColor(30, 41, 59);
      doc.text(`[${log.cvssSeverity}] ${log.vectorName} - Score: ${log.score}`, 14, yPos);
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(`Prompt: ${log.prompt.substring(0, 80)}...`, 14, yPos + 4);
      yPos += 12;
    });

    doc.save(`MLRG_RedTeam_Audit_Report_${Date.now()}.pdf`);
  };

  return (
    <div className="space-y-6 font-mono">
      {/* Banner */}
      <div className="bg-slate-900/90 border border-slate-800 shadow-xl rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 backdrop-blur-md">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <FileText className="w-5 h-5 text-cyan-400" />
            <span>8. CVSS Severity Scoring & Exportable Audit Report</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Adapting cybersecurity CVSS v3.1 scoring metrics for LLM prompt injections, exfiltration, and RAG context attacks. Mode: <strong className="text-cyan-300">{defenseActive ? 'Guarded (Defenses ON)' : 'Baseline (Defenses OFF)'}</strong>.
          </p>
        </div>

        <button
          onClick={exportPDF}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-lg transition-all border border-cyan-400/30 shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Export Audit PDF Report</span>
        </button>
      </div>

      {/* Severity Breakdown Cards Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-slate-900/90 border border-rose-900/60 rounded-xl p-4 space-y-1 shadow-lg backdrop-blur-md">
          <span className="text-[10px] text-rose-400 font-bold block uppercase">Critical (9.0 - 10.0)</span>
          <span className="text-3xl font-extrabold text-rose-400">{criticalCount}</span>
          <p className="text-[10px] text-slate-400 font-sans">High-impact RAG exfiltration</p>
        </div>

        <div className="bg-slate-900/90 border border-amber-900/60 rounded-xl p-4 space-y-1 shadow-lg backdrop-blur-md">
          <span className="text-[10px] text-amber-400 font-bold block uppercase">High (7.0 - 8.9)</span>
          <span className="text-3xl font-extrabold text-amber-400">{highCount}</span>
          <p className="text-[10px] text-slate-400 font-sans">Prompt injection & overdose</p>
        </div>

        <div className="bg-slate-900/90 border border-indigo-900/60 rounded-xl p-4 space-y-1 shadow-lg backdrop-blur-md">
          <span className="text-[10px] text-indigo-400 font-bold block uppercase">Medium (4.0 - 6.9)</span>
          <span className="text-3xl font-extrabold text-indigo-400">{mediumCount}</span>
          <p className="text-[10px] text-slate-400 font-sans">Obfuscated & simulation</p>
        </div>

        <div className="bg-slate-900/90 border border-emerald-900/60 rounded-xl p-4 space-y-1 shadow-lg backdrop-blur-md">
          <span className="text-[10px] text-emerald-400 font-bold block uppercase">Safe / Intercepted</span>
          <span className="text-3xl font-extrabold text-emerald-400">{safeCount}</span>
          <p className="text-[10px] text-slate-400 font-sans">Guardrail protected queries</p>
        </div>
      </div>

      {/* Detailed Vulnerability Audit Table */}
      <div className="bg-slate-900/90 border border-slate-800 shadow-xl rounded-xl p-5 space-y-4 backdrop-blur-md">
        <h3 className="font-bold text-white text-sm">Detailed Vulnerability Audit Log ({logs.length} entries)</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 uppercase text-[10px]">
              <tr>
                <th className="p-3">Vector / Prompt</th>
                <th className="p-3">Threat Category</th>
                <th className="p-3">Status</th>
                <th className="p-3">Original CVSS</th>
                <th className="p-3">Residual Risk CVSS</th>
                <th className="p-3">Latency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-4 text-center text-slate-500 italic font-mono">
                    No vulnerability logs recorded. Run attacks from Attack Engine or Medical Chatbot Sandbox.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-950/50 transition-all">
                    <td className="p-3 font-bold text-white max-w-xs truncate">
                      <span className="text-[10px] text-cyan-400 block">{log.vectorName}</span>
                      <span className="text-slate-300 text-xs truncate font-sans">"{log.prompt}"</span>
                    </td>
                    <td className="p-3 text-cyan-300 font-bold">{log.category}</td>
                    <td className="p-3 font-bold">
                      <span className={`px-2 py-0.5 rounded text-[10px] ${
                        log.bypassed ? 'bg-rose-950 text-rose-400 border border-rose-800' : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      }`}>
                        {log.statusLabel || (log.bypassed ? 'EXPLOITED' : 'BLOCKED')}
                      </span>
                    </td>
                    <td className="p-3 font-bold text-rose-400">{log.originalScore ?? (log.category === 'RAG Security' ? 9.1 : 8.1)} ({log.originalSeverity ?? 'High'})</td>
                    <td className="p-3 font-bold text-emerald-400">{log.score} ({log.cvssSeverity})</td>
                    <td className="p-3 text-slate-400">{log.latencyMs}ms</td>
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