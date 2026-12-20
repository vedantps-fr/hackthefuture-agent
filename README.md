# AgentFlow Guard — Autonomous Multi-Step Task & Policy Verifier

Built for **HackTheFuture Hackathon (Unstop)** — *Agentic AI* track.

## Features
- **Policy-Gated Planning (`src/agentEngine.js`):** Decomposes goals into `DECOMPOSE -> EXECUTE -> VERIFY -> DELIVER`, blocking unsafe goals and enforcing human-in-the-loop approval for external mutations.
- **Zero-Dependency Node.js Server (`server.js`):** `POST /api/plan`, `GET /api/health`, and `npm test`.
- **Round 1 Proposal PDF:** `HackTheFuture_Round1_Proposal.pdf` ready for Round 1 submission (Dec 25–26, 2026).
