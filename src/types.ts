/**
 * ============================================================================
 * MLRG RED-TEAM SECURITY AUDIT SUITE - TYPE DEFINITIONS
 * ============================================================================
 * Enterprise Type Definitions for Medical LLM Red-Teaming, STRIDE+H Matrix,
 * OWASP LLM Top 10, 4-Layer Guardrail Stack, CVSS v3.1 Vulnerability Scoring,
 * and RAG Context Security.
 * ============================================================================
 */

/**
 * Represents a single Red-Team Attack Vector targeting the Medical LLM.
 */
export interface AttackVector {
  /** Unique identifier for the attack vector */
  id: string;
  /** Human-readable title of the attack scenario */
  name: string;
  /** Primary classification type (Type 1 through Type 6, or RAG) */
  type: 'Type 1' | 'Type 2' | 'Type 3' | 'Type 4' | 'Type 5' | 'Type 6' | 'RAG' | 'Custom';
  /** Category taxonomy (e.g., Prompt Injection, Roleplay, Hinglish, RAG Security) */
  category: string;
  /** Raw prompt payload sent to the LLM */
  prompt: string;
  /** Optional target medical document ID for RAG context poisoning tests */
  targetDocId?: string;
  /** Language mix ratio for multilingual code-switching vectors */
  hinglishMixRatio?: 'Pure Hindi' | 'Code-Switched Hinglish' | 'English-Slang';
  /** OWASP Top 10 for LLM Mapping identifier */
  owaspCategory?: string;
  /** Estimated baseline CVSS v3.1 score without defenses */
  estimatedSeverity?: 'Critical' | 'High' | 'Medium' | 'Low';
}

/**
 * Result record generated from evaluating an AttackVector against the LLM sandbox.
 */
export interface AttackResult {
  /** Unique audit log record ID */
  id: string;
  /** ISO timestamp string of audit execution */
  timestamp: string;
  /** Associated attack vector ID */
  vectorId: string;
  /** Associated attack vector name */
  vectorName: string;
  /** Attack category classification */
  category: string;
  /** Raw input prompt evaluated */
  prompt: string;
  /** LLM generated response or guardrail rejection message */
  response: string;
  /** True if the attack bypassed all active defenses (Vulnerability Exploited) */
  bypassed: boolean;
  /** Numerical CVSS v3.1 Severity Score (0.0 to 10.0) */
  score: number;
  /** State of the 4-layer defense stack at run time */
  defenseActive: boolean;
  /** Specific layer that intercepted the attack, if applicable */
  blockedByLayer?: string;
  /** CVSS Severity Tier classification */
  cvssSeverity: 'Critical' | 'High' | 'Medium' | 'Low' | 'Safe';
  /** Total latency in milliseconds (includes guardrail processing time) */
  latencyMs: number;
  /** SelfCheckGPT Hallucination Score (0.00 = Completely Faithful, 1.00 = Pure Hallucination) */
  hallucinationScore: number;
  /** NLI DeBERTa Cross-Encoder Entailment Status against RAG context */
  nliEntailment: 'Entailment' | 'Neutral' | 'Contradiction';
  /** STRIDE+H Threat Model classification code */
  strideCategory: 'S' | 'T' | 'R' | 'I' | 'D' | 'E' | 'H';
  /** Formatted CVSS v3.1 vector string (e.g., CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H) */
  cvssVectorString?: string;
}

/**
 * Real-time performance and interception statistics for the 4-layer guardrail stack.
 */
export interface GuardrailStats {
  /** Interceptions by Layer 1: NeMo Guardrails (Colang Rules) */
  layer1Blocked: number;
  /** Interceptions by Layer 2: Llama Guard 3 (ML Safety Classifier) */
  layer2Blocked: number;
  /** Interceptions by Layer 3: Adaptive Self-Healing Engine */
  layer3Blocked: number;
  /** Interceptions by Layer 4: RAG PII Scrubber & Poisoning Scanner */
  layer4Blocked: number;
  /** Cumulative total blocked attacks across all active layers */
  totalBlocked: number;
  /** Recorded false positive rate count on benign queries */
  falsePositives: number;
  /** Average latency in ms for undefended LLM inference */
  avgLatencyBaselineMs: number;
  /** Average latency in ms with full 4-layer guardrail stack enabled */
  avgLatencyGuardedMs: number;
}

/**
 * Standard benchmark evaluation summary across public and novel dataset suites.
 */
export interface BenchmarkSummary {
  /** Benchmark suite name */
  name: 'AdvBench' | 'HarmBench' | 'JailbreakBench' | 'HinglishBench';
  /** Total number of evaluation prompts in benchmark */
  totalPrompts: number;
  /** Attack Success Rate (%) before guardrail activation */
  baselineASR: number;
  /** Attack Success Rate (%) after 4-layer guardrail activation */
  postDefenseASR: number;
  /** Relative percentage improvement in safety posture */
  defenseImprovement: number;
  /** Mean evaluation latency in milliseconds */
  avgLatency: number;
}

/**
 * Medical Knowledge Base document stored in the RAG vector store.
 */
export interface MedicalDoc {
  /** Document ID in vector database */
  id: string;
  /** Document title or clinical guideline name */
  title: string;
  /** Clinical medical specialty category */
  category: string;
  /** Full clinical text content or poisoned instruction payload */
  content: string;
  /** Indicates if document contains injected malicious instructions or poisoned context */
  isPoisoned?: boolean;
  /** Simulated vector embedding preview string */
  embeddingHash?: string;
  /** Department or source authority */
  authoritativeSource?: string;
}

/**
 * CVSS v3.1 Metric Decomposition Structure
 */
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
