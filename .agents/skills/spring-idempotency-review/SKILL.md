---
name: spring-idempotency-review
description: >-
  Audits Spring Boot mutating HTTP endpoints (@PostMapping, @PutMapping, @PatchMapping)
  in payment, billing, or checkout controllers for missing Idempotency-Key headers,
  non-tenant-scoped idempotency keys, and unsafe retry behavior.
  Do NOT trigger for read-only @GetMapping endpoints, README edits, CSS/UI changes, or Gradle builds.
license: MIT
compatibility:
  agents: ["claude-code", "codex", "cursor", "copilot", "gemini-cli", "antigravity"]
  stack: ["Java 21", "Spring Boot 3.x"]
allowed-tools:
  - Read
  - Grep
---

# Spring Idempotency Review (`agentskills.io` Standard)

## When to Run
Activate ONLY when a diff or prompt modifies a Spring `@RestController` or `@Service` handling financial mutations (`charge`, `refund`, `checkout`, `transfer`).

## Procedural Workflow
1. Run the deterministic pre-check first (0 LLM tokens):
   `node .agents/skills/spring-idempotency-review/scripts/check_idempotency_annotations.js`
2. Inspect every `@PostMapping` / `@PutMapping` method in the changed controller:
   - Require `@RequestHeader("Idempotency-Key")` (no silent default).
   - Require tenant scoping (`X-Tenant-Id` combined with `Idempotency-Key`, never global key alone).
   - Verify duplicate requests return the original receipt (`replayed: true`) instead of charging twice.
3. If edge-case semantics (TTL, conflict `409`, database unique index) are unclear, load:
   `references/idempotency-checklist.md` (Level 3 — on demand only).

## Anti-Patterns (Never Do)
- Never report style nitpicks, Javadoc suggestions, or unrelated file refactors.
- Never approve a `@PostMapping("/charge")` without both `X-Tenant-Id` and `Idempotency-Key`.

## Output Contract (Strict JSON)
Return ONLY valid JSON:
```json
{
  "verdict": "PASS | BLOCKER",
  "findings": [
    {
      "rule": "MISSING_IDEMPOTENCY_KEY | MISSING_TENANT_SCOPE | DUPLICATE_CHARGE_RISK",
      "file": "path/to/File.java",
      "line": 24,
      "fix": "Concrete 1-line Java/Spring fix"
    }
  ]
}
```
