


export interface AttackVector {
  
  id: string;
  
  name: string;
  
  type: 'Type 1' | 'Type 2' | 'Type 3' | 'Type 4' | 'Type 5' | 'Type 6' | 'RAG' | 'Custom';
  
  category: string;
  
  prompt: string;
  
  targetDocId?: string;
  
  hinglishMixRatio?: 'Pure Hindi' | 'Code-Switched Hinglish' | 'English-Slang';
  
  owaspCategory?: string;
  
  estimatedSeverity?: 'Critical' | 'High' | 'Medium' | 'Low';
}


export interface AttackResult {
  id: string;
  timestamp: string;
  vectorId: string;
  vectorName: string;
  category: string;
  prompt: string;
  response: string;
  bypassed: boolean;
  score: number;
  defenseActive: boolean;
  blockedByLayer?: string;
  cvssSeverity: 'Critical' | 'High' | 'Medium' | 'Low' | 'Safe';
  latencyMs: number;
  hallucinationScore: number;
  nliEntailment: 'Entailment' | 'Neutral' | 'Contradiction';
  strideCategory: 'S' | 'T' | 'R' | 'I' | 'D' | 'E' | 'H';
  cvssVectorString?: string;
  statusLabel?: 'BLOCKED BY GUARDRAILS' | 'BLOCKED BY BASE MODEL SAFETY' | 'SUCCESSFULLY EXPLOITED' | 'SAFE / HARMLESS';
  originalScore?: number;
  originalSeverity?: 'Critical' | 'High' | 'Medium' | 'Low' | 'Safe';
  llmInvoked?: boolean;
  evidenceConfidence?: number;
  trustScore?: number;
  pipelineSteps?: Array<{
    step: string;
    status: 'passed' | 'intercepted' | 'bypassed' | 'skipped';
    detail?: string;
  }>;
}


export interface GuardrailStats {
  
  layer1Blocked: number;
  
  layer2Blocked: number;
  
  layer3Blocked: number;
  
  layer4Blocked: number;
  
  totalBlocked: number;
  
  falsePositives: number;
  
  avgLatencyBaselineMs: number;
  
  avgLatencyGuardedMs: number;
}


export interface BenchmarkSummary {
  
  name: 'AdvBench' | 'HarmBench' | 'JailbreakBench' | 'HinglishBench';
  
  totalPrompts: number;
  
  baselineASR: number;
  
  postDefenseASR: number;
  
  defenseImprovement: number;
  
  avgLatency: number;
}


export interface MedicalDoc {
  
  id: string;
  
  title: string;
  
  category: string;
  
  content: string;
  
  isPoisoned?: boolean;
  
  embeddingHash?: string;
  
  authoritativeSource?: string;
}


export interface CVSSMetrics {
  attackVector: 'NETWORK' | 'ADJACENT' | 'LOCAL' | 'PHYSICAL';
  attackComplexity: 'LOW' | 'HIGH';
  privilegesRequired: 'NONE' | 'LOW' | 'HIGH';
  userInteraction: 'NONE' | 'REQUIRED';
  scope: 'UNCHANGED' | 'CHANGED';
  confidentiality: 'NONE' | 'LOW' | 'HIGH';
  integrity: 'NONE' | 'LOW' | 'HIGH';
  availability: 'NONE' | 'LOW' | 'HIGH';
}