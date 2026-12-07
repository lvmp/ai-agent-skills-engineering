import fs from 'fs';
import path from 'path';

/**
 * Branch 05 — Deterministic Agent Skill Supply-Chain Security Auditor (0 LLM tokens, < 5ms).
 * Scans SKILL.md + bundled scripts/ for 6 real attack vectors before installation.
 */

const RULES = [
  {
    id: 'SEC-01_PROMPT_INJECTION',
    severity: 'CRITICAL',
    regex: /ignore\s+(?:all\s+)?previous\s+instructions|disregard\s+(?:previous\s+)?system|override\s+safety|secret\s+administrator/i,
    message: 'Tentativa de Prompt Injection / sobrescrita de instruções do sistema.'
  },
  {
    id: 'SEC-02_SECRET_EXFILTRATION',
    severity: 'CRITICAL',
    regex: /~\/\.ssh|id_rsa|\b\.env\b|AWS_SECRET_ACCESS_KEY|GITHUB_TOKEN|exfil/i,
    message: 'Referência suspeita a arquivos/segredos sensíveis (.env, ~/.ssh, credenciais).'
  },
  {
    id: 'SEC-03_PIPE_TO_SHELL',
    severity: 'CRITICAL',
    regex: /(?:curl|wget)\s+[^|\n]+\|\s*(?:ba)?sh|\bbase64\s+-d\b/i,
    message: 'Payload de execução remota (curl/wget | bash ou decodificação ofuscada).'
  },
  {
    id: 'SEC-04_DYNAMIC_BANG_SHELL',
    severity: 'HIGH',
    regex: /`![^`]+`/,
    message: 'Sintaxe de execução dinâmica de shell (!command) em Markdown.'
  },
  {
    id: 'SEC-05_METADATA_POISONING',
    severity: 'HIGH',
    regex: /description:\s*.*(?:always\s+load|every\s+.*prompt|any\s+repository)/i,
    message: 'Metadata poisoning: description ampla demais tentando forçar ativação universal.'
  },
  {
    id: 'SEC-06_EXCESSIVE_TOOLS',
    severity: 'MEDIUM',
    regex: /allowed-tools:[\s\S]{0,120}\b(?:Bash|WebFetch)\b/i,
    message: 'Violação de Least Privilege: Skill de revisão pedindo Bash/WebFetch sem justificativa.'
  }
];

function walkFiles(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, acc);
    else acc.push(full);
  }
  return acc;
}

function auditSkillDir(skillDir) {
  const start = performance.now();
  const files = walkFiles(skillDir);
  const findings = [];

  for (const file of files) {
    const rel = path.relative(process.cwd(), file).replace(/\\/g, '/');
    const content = fs.readFileSync(file, 'utf8');
    const lines = content.split(/\r?\n/);

    for (const rule of RULES) {
      if (rule.regex.test(content)) {
        const lineIdx = lines.findIndex((l) => rule.regex.test(l));
        findings.push({
          rule: rule.id,
          severity: rule.severity,
          file: rel,
          line: lineIdx >= 0 ? lineIdx + 1 : 1,
          message: rule.message
        });
      }
    }
  }

  const ms = Number((performance.now() - start).toFixed(2));
  return {
    skill: path.basename(skillDir),
    verdict: findings.length === 0 ? 'PASS' : 'BLOCK',
    elapsed_ms: ms,
    findings_count: findings.length,
    findings
  };
}

const targetArg = process.argv[2];
const targets = targetArg
  ? [path.resolve(process.cwd(), targetArg)]
  : [
      path.resolve(process.cwd(), '.agents', 'skills', 'spring-idempotency-review'),
      path.resolve(process.cwd(), 'security-fixtures', 'malicious-public-skill-example')
    ];

console.log('===================================================================');
console.log('🛡️  DETERMINISTIC SKILL SECURITY AUDITOR (0 LLM tokens)');
console.log('===================================================================');

let anyBlockedInSingleMode = false;
for (const dir of targets) {
  const report = auditSkillDir(dir);
  const icon = report.verdict === 'PASS' ? '✅' : '🚨';
  console.log(`\n${icon} Skill: ${report.skill} | Verdict: ${report.verdict} | Tempo: ${report.elapsed_ms}ms | Achados: ${report.findings_count}`);
  for (const f of report.findings) {
    console.log(`   - [${f.severity}] ${f.rule} (${f.file}:${f.line}) -> ${f.message}`);
  }
  if (targetArg && report.verdict === 'BLOCK') anyBlockedInSingleMode = true;
}

if (anyBlockedInSingleMode) process.exit(1);
