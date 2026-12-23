// Offline illustrative core. Boolean flags are fixture inputs, NOT trusted production authentication.
// No external writes, no real model calls, no production security claims.
import policy from './policy.json' with {type:'json'};

export function recommend(input) {
  function output(outcome, reasons) {
    return {outcome, reasons, policyVersion: policy.version, mode:'shadow', writesExecuted:0};
  }
  if (!input || input.trustedActorPermitted !== true) return output('reject',['actor-not-permitted']);
  const bps = input.requestedDiscountBps;
  if (!Number.isInteger(bps) || bps < 0 || bps > 10000) return output('reject',['invalid-discount']);
  if (bps > policy.absoluteMaxBps) return output('reject',['hard-limit']);
  if (input.policyVersion !== policy.version) return output('escalate',['policy-version-unverified']);
  if (input.evidenceComplete !== true) return output('escalate',['missing-evidence']);
  if (input.semanticRisk !== 'clear') return output('escalate',['semantic-risk-or-unknown']);
  if (bps > policy.autoApprovalMaxBps && input.trustedApprovalVerified !== true) {
    return output('escalate',['approval-required']);
  }
  return output('approve',['policy-satisfied']);
}
