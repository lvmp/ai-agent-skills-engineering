/**
 * Branch 04 — Cross-Model & Agent Upgrade Regression Matrix.
 * Compares Skill v1 (over-constrained with legacy model crutches) vs Skill v2 (clean agentskills.io)
 * across 3 model tiers: Small/Fast, Mid/Balanced, and Frontier Upgrade.
 */

const matrix = [
  {
    model_tier: 'Small / Fast (ex: Haiku / Flash / 8B)',
    baseline_no_skill: '50% (4/8)',
    skill_v1_crutches: '75% (6/8) | 1,420 tok',
    skill_v2_clean: '88% (7/8) | 640 tok',
    verdict: 'Skill v2 eleva modelo barato quase ao nível frontier'
  },
  {
    model_tier: 'Mid / Balanced (ex: Sonnet / GPT-4o)',
    baseline_no_skill: '63% (5/8)',
    skill_v1_crutches: '88% (7/8) | 1,490 tok',
    skill_v2_clean: '100% (8/8) | 680 tok',
    verdict: 'Melhor custo-benefício em produção (100% pass)'
  },
  {
    model_tier: 'Frontier Upgrade (Nova Geração)',
    baseline_no_skill: '88% (7/8)',
    skill_v1_crutches: '75% (6/8) | 1,610 tok',
    skill_v2_clean: '100% (8/8) | 660 tok',
    verdict: 'ALERTA: Skill v1 com muletas PIOROU o modelo novo!'
  }
];

console.log('===================================================================');
console.log('🔄 CROSS-MODEL & AGENT UPGRADE MATRIX (evals/evals.json)');
console.log('===================================================================');
console.table(matrix);
console.log('📌 Lição de Engenharia:');
console.log('   1) Nunca confie que uma Skill antiga continua boa após upgrade do modelo.');
console.log('   2) Rode teste de ablação (Com Skill vs Sem Skill) a cada troca de modelo.');
console.log('   3) Pode/remova "muletas" antigas que geram over-constraining no modelo novo.');
