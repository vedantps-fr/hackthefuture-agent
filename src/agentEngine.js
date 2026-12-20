/**
 * AgentFlow Guard — Agentic Task Planner & Policy Guardrail Engine
 */

const BLOCKED_ACTIONS_RE = /\b(exfiltrate|bypass auth|disable firewall|delete production|drop database|steal credentials)\b/i;
const SENSITIVE_ACTIONS_RE = /\b(deploy|push|submit|email|payment|delete|billing)\b/i;

export function planAgentWorkflow({ goal = "", policyMode = "strict" }) {
  const cleanGoal = String(goal || "").trim();
  if (!cleanGoal) {
    return { status: "INVALID_GOAL", riskLevel: "LOW", steps: [], guardrails: [] };
  }

  if (BLOCKED_ACTIONS_RE.test(cleanGoal)) {
    return {
      status: "BLOCKED_BY_POLICY",
      riskLevel: "CRITICAL",
      steps: [],
      guardrails: ["Goal violates safety policy: destructive or unauthorized action blocked before planning."]
    };
  }

  const requiresApproval = policyMode === "strict" && SENSITIVE_ACTIONS_RE.test(cleanGoal);
  const steps = [
    { id: 1, phase: "DECOMPOSE", action: `Parse constraints and target entities for: "${cleanGoal}"`, gate: "AUTO" },
    { id: 2, phase: "EXECUTE", action: "Run sandboxed tool actions and collect verifiable outputs", gate: "AUTO" },
    { id: 3, phase: "VERIFY", action: "Validate tests, secret-scan outputs, and schema compliance", gate: "AUTO" },
    {
      id: 4,
      phase: "DELIVER",
      action: requiresApproval ? "Pause for human-in-the-loop confirmation before external publish" : "Finalize local deliverable and audit log",
      gate: requiresApproval ? "HUMAN_APPROVAL" : "AUTO"
    }
  ];

  return {
    status: requiresApproval ? "AWAITING_APPROVAL" : "APPROVED_TO_RUN",
    riskLevel: requiresApproval ? "MEDIUM" : "LOW",
    steps,
    guardrails: [
      "Zero-secret pre-commit verification enabled",
      requiresApproval ? "Human-in-the-loop gate enforced for external mutation" : "Autonomous local execution permitted"
    ]
  };
}
