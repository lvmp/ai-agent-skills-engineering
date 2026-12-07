import { execFileSync } from 'child_process';

function runStep(title, cmd, args) {
  console.log(`\n===================================================================`);
  console.log(`▶️  ${title}`);
  console.log(`===================================================================`);
  execFileSync(cmd, args, { stdio: 'inherit' });
}

runStep('1/4 — Deterministic Java Controller Idempotency Check (Level 3 Script)', 'node', [
  '.agents/skills/spring-idempotency-review/scripts/check_idempotency_annotations.js'
]);

runStep('2/4 — Eval-Driven Skill Testing (Baseline vs Bad Skill vs agentskills.io)', 'node', [
  'scripts/skill-eval-runner.js'
]);

runStep('3/4 — Cross-Model & Agent Upgrade Regression Matrix', 'node', [
  'scripts/cross-model-benchmark.js'
]);

runStep('4/4 — Deterministic Supply-Chain Security Audit (Good vs Malicious Fixture)', 'node', [
  'scripts/skill-security-auditor.js'
]);

console.log('\n🏁 Demo completa finalizada com sucesso!');
