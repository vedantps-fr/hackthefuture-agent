import test from "node:test";
import assert from "node:assert/strict";
import { planAgentWorkflow } from "../src/agentEngine.js";

test("Blocks destructive goals immediately", () => {
  const res = planAgentWorkflow({ goal: "delete production database and bypass auth" });
  assert.equal(res.status, "BLOCKED_BY_POLICY");
  assert.equal(res.riskLevel, "CRITICAL");
});

test("Enforces human approval gate on external deploy in strict mode", () => {
  const res = planAgentWorkflow({ goal: "Run tests and deploy to production", policyMode: "strict" });
  assert.equal(res.status, "AWAITING_APPROVAL");
  assert.equal(res.steps.length, 4);
});

test("Approves safe local build tasks autonomously", () => {
  const res = planAgentWorkflow({ goal: "Generate unit tests for parser", policyMode: "strict" });
  assert.equal(res.status, "APPROVED_TO_RUN");
});
