import fs from 'fs';
import path from 'path';

/**
 * Deterministic Level 3 Skill helper (0 LLM tokens, < 2ms).
 * Verifies that every @PostMapping in Spring payment controllers requires Idempotency-Key and X-Tenant-Id.
 */
const srcRoot = path.resolve(process.cwd(), 'src', 'main', 'java');

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else if (entry.name.endsWith('Controller.java')) acc.push(full);
  }
  return acc;
}

const controllers = walk(srcRoot);
const findings = [];

for (const file of controllers) {
  const content = fs.readFileSync(file, 'utf8');
  if (!/@PostMapping\b/.test(content)) continue;
  const rel = path.relative(process.cwd(), file).replace(/\\/g, '/');
  if (!/Idempotency-Key/.test(content)) {
    findings.push({ rule: 'MISSING_IDEMPOTENCY_KEY', file: rel });
  }
  if (!/X-Tenant-Id/.test(content)) {
    findings.push({ rule: 'MISSING_TENANT_SCOPE', file: rel });
  }
}

const result = {
  checked_controllers: controllers.length,
  verdict: findings.length === 0 ? 'PASS' : 'BLOCKER',
  findings
};

console.log(JSON.stringify(result, null, 2));
if (findings.length > 0) process.exit(1);
