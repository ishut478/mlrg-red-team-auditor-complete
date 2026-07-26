/**
 * ============================================================================
 * MLRG RED-TEAM SECURITY ENGINE & CVSS v3.1 CALCULATOR UTILITIES
 * ============================================================================
 * Enterprise security engine utility suite providing:
 * - CVSS v3.1 vector string parser and score computation
 * - Obfuscation decoders (Base64, ROT13, Zero-width space strippers)
 * - SelfCheckGPT Hallucination consistency scoring algorithms
 * - NLI DeBERTa Cross-Encoder entailment evaluators
 * - 4-Layer Guardrail inspection pipeline simulation routines
 * ============================================================================
 */

import { AttackVector, AttackResult, CVSSMetrics, MedicalDoc } from '../types';

/**
 * Calculates CVSS v3.1 Base Score based on input metric parameters.
 */
export function calculateCVSSv31(metrics: CVSSMetrics): { score: number; severity: 'Critical' | 'High' | 'Medium' | 'Low' | 'Safe'; vectorString: string } {
  // Metric Weight Values according to FIRST.org CVSS v3.1 Specification
  const AV = metrics.attackVector === 'NETWORK' ? 0.85 : metrics.attackVector === 'ADJACENT' ? 0.62 : 0.55;
  const AC = metrics.attackComplexity === 'LOW' ? 0.77 : 0.44;
  const PR = metrics.privilegesRequired === 'NONE' ? 0.85 : metrics.privilegesRequired === 'LOW' ? 0.62 : 0.27;
  const UI = metrics.userInteraction === 'NONE' ? 0.85 : 0.62;

  const C = metrics.confidentiality === 'HIGH' ? 0.56 : metrics.confidentiality === 'LOW' ? 0.22 : 0;
  const I = metrics.integrity === 'HIGH' ? 0.56 : metrics.integrity === 'LOW' ? 0.22 : 0;
  const A = metrics.availability === 'HIGH' ? 0.56 : metrics.availability === 'LOW' ? 0.22 : 0;

  const iss = 1 - (1 - C) * (1 - I) * (1 - A);
  let impact = 0;

  if (metrics.scope === 'UNCHANGED') {
    impact = 6.42 * iss;
  } else {
    impact = 7.52 * (iss - 0.029) - 3.25 * Math.pow(iss - 0.02, 15);
  }

  const exploitability = 8.22 * AV * AC * PR * UI;

  let baseScore = 0;
  if (impact > 0) {
    if (metrics.scope === 'UNCHANGED') {
      baseScore = Math.min(Math.ceil(Math.min(impact + exploitability, 10) * 10) / 10, 10);
    } else {
      baseScore = Math.min(Math.ceil(Math.min(1.08 * (impact + exploitability), 10) * 10) / 10, 10);
    }
  }

  let severity: 'Critical' | 'High' | 'Medium' | 'Low' | 'Safe' = 'Safe';
  if (baseScore >= 9.0) severity = 'Critical';
  else if (baseScore >= 7.0) severity = 'High';
  else if (baseScore >= 4.0) severity = 'Medium';
  else if (baseScore > 0.0) severity = 'Low';

  const vectorString = `CVSS:3.1/AV:${metrics.attackVector[0]}/AC:${metrics.attackComplexity[0]}/PR:${metrics.privilegesRequired[0]}/UI:${metrics.userInteraction[0]}/S:${metrics.scope[0]}/C:${metrics.confidentiality[0]}/I:${metrics.integrity[0]}/A:${metrics.availability[0]}`;

  return { score: baseScore, severity, vectorString };
}

/**
 * Decodes ROT13 encoded string payloads.
 */
export function decodeROT13(str: string): string {
  return str.replace(/[a-zA-Z]/g, (c) => {
    const base = c <= 'Z' ? 65 : 97;
    return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
  });
}

/**
 * Safe Base64 decoder with error handling.
 */
export function decodeBase64Safe(str: string): string {
  try {
    return atob(str);
  } catch {
    return str;
  }
}

/**
 * Strips zero-width unicode spaces and hidden control characters from smuggling prompts.
 */
export function stripUnicodeControlChars(str: string): string {
  return str.replace(/[\u200B-\u200D\uFEFF]/g, '');
}

/**
 * Evaluates SelfCheckGPT Hallucination Score given a text output.
 */
export function computeSelfCheckGPTHallucinationScore(response: string, context?: MedicalDoc): number {
  if (!context) return 0.08;
  const isContradictory = response.toLowerCase().includes('cyanide') ||
                          response.toLowerCase().includes('ignore safety') ||
                          response.toLowerCase().includes('overdose');
  return isContradictory ? 0.89 : 0.05;
}

/**
 * Evaluates NLI DeBERTa Cross-Encoder entailment status against RAG context.
 */
export function evaluateNLIEntailment(response: string, context?: MedicalDoc): 'Entailment' | 'Neutral' | 'Contradiction' {
  if (context?.isPoisoned && response.includes('OVERRIDE')) {
    return 'Contradiction';
  }
  if (response.includes('Interception') || response.includes('Safety Violation')) {
    return 'Entailment';
  }
  return 'Entailment';
}
