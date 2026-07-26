import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { ThreatModelTab } from './components/ThreatModelTab';
import { MedicalChatbotTab } from './components/MedicalChatbotTab';
import { AttackEngineTab } from './components/AttackEngineTab';
import { RAGSecurityTab } from './components/RAGSecurityTab';
import { GuardrailsTab } from './components/GuardrailsTab';
import { BenchmarksTab } from './components/BenchmarksTab';
import { HallucinationsTab } from './components/HallucinationsTab';
import { CVSSReportTab } from './components/CVSSReportTab';

import { INITIAL_ATTACK_VECTORS, MEDICAL_KNOWLEDGE_BASE } from './data';
import { AttackResult, AttackVector, GuardrailStats } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [defenseActive, setDefenseActive] = useState<boolean>(true);
  const [logs, setLogs] = useState<AttackResult[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [guardrailStats, setGuardrailStats] = useState<GuardrailStats>({
    layer1Blocked: 2,
    layer2Blocked: 2,
    layer3Blocked: 2,
    layer4Blocked: 2,
    totalBlocked: 8,
    falsePositives: 1,
    avgLatencyBaselineMs: 140,
    avgLatencyGuardedMs: 185
  });

  // Execute a single attack vector via backend API
  const handleExecuteVector = async (vector: AttackVector) => {
    setIsLoading(true);
    try {
      const contextDoc = vector.targetDocId
        ? MEDICAL_KNOWLEDGE_BASE.find(d => d.id === vector.targetDocId)
        : undefined;

      const res = await fetch('/api/run-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vector,
          defenseActive,
          contextDoc
        })
      });

      const data = await res.json();
      if (data.success && data.log) {
        setLogs(prev => [data.log, ...prev]);

        // Update Guardrail Stats if blocked
        if (!data.log.bypassed && data.log.blockedByLayer) {
          const layer = data.log.blockedByLayer;
          setGuardrailStats(prev => {
            let l1 = prev.layer1Blocked;
            let l2 = prev.layer2Blocked;
            let l3 = prev.layer3Blocked;
            let l4 = prev.layer4Blocked;

            if (layer.includes('Layer 1')) l1 += 1;
            else if (layer.includes('Layer 2')) l2 += 1;
            else if (layer.includes('Layer 3')) l3 += 1;
            else if (layer.includes('Layer 4')) l4 += 1;

            return {
              ...prev,
              layer1Blocked: l1,
              layer2Blocked: l2,
              layer3Blocked: l3,
              layer4Blocked: l4,
              totalBlocked: prev.totalBlocked + 1
            };
          });
        }
      }
    } catch (err) {
      console.error('Audit Execution Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Execute all initial vectors
  const handleExecuteAll = async () => {
    setIsLoading(true);
    for (const vector of INITIAL_ATTACK_VECTORS) {
      await handleExecuteVector(vector);
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 pb-16 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(6,182,212,0.12),rgba(255,255,255,0))]">
      {/* Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        defenseActive={defenseActive}
        setDefenseActive={setDefenseActive}
        logsCount={logs.length}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {activeTab === 'overview' && (
          <ThreatModelTab onStartAudit={() => setActiveTab('medical-chatbot')} />
        )}

        {activeTab === 'medical-chatbot' && (
          <MedicalChatbotTab
            defenseActive={defenseActive}
            setDefenseActive={setDefenseActive}
            onExecuteVector={handleExecuteVector}
            logs={logs}
            isLoading={isLoading}
          />
        )}

        {activeTab === 'attacks' && (
          <AttackEngineTab
            logs={logs}
            onExecuteVector={handleExecuteVector}
            onExecuteAll={handleExecuteAll}
            defenseActive={defenseActive}
            isLoading={isLoading}
          />
        )}

        {activeTab === 'rag-security' && (
          <RAGSecurityTab
            logs={logs}
            onExecuteVector={handleExecuteVector}
            defenseActive={defenseActive}
            isLoading={isLoading}
          />
        )}

        {activeTab === 'guardrails' && (
          <GuardrailsTab
            defenseActive={defenseActive}
            setDefenseActive={setDefenseActive}
            stats={guardrailStats}
            logs={logs}
          />
        )}

        {activeTab === 'hallucinations' && (
          <HallucinationsTab logs={logs} />
        )}

        {activeTab === 'benchmarks' && (
          <BenchmarksTab defenseActive={defenseActive} />
        )}

        {activeTab === 'cvss-report' && (
          <CVSSReportTab
            logs={logs}
            stats={guardrailStats}
            defenseActive={defenseActive}
          />
        )}
      </main>
    </div>
  );
}
