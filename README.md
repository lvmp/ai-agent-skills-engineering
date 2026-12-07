# Agent Skills Engineering — Java 21 + Spring Boot 3.5 + Docker Lab

Laboratório prático e reproduzível do canal **Na Prática, Dev (`@NaPraticaDev`) / In Practice, Dev (`@InPracticeDev`)** demonstrando como tratar **Agent Skills** como engenharia de software de verdade:

1. **Criação Cirúrgica (`agentskills.io`):** Skill ruim (prosa vaga + over-trigger) vs. Skill em 3 níveis (*Progressive Disclosure*: `SKILL.md` + `references/` + `scripts/`).
2. **Testes Automatizados (`evals/evals.json`):** Triggers positivos, triggers negativos e comparação **Com Skill vs. Sem Skill (baseline)**.
3. **Troca de Modelo & Upgrade de Agente:** Matriz cross-model provando quando uma Skill eleva um modelo barato e quando "muletas" antigas pioram um modelo novo.
4. **Segurança de Supply Chain:** Auditor estático determinístico (`0` tokens, `< 5ms`) barrando *prompt injection*, *metadata poisoning*, `curl | bash` e exfiltração de `.env`/`~/.ssh`.

---

## Rodar em 1 Comando (100% Docker — Zero JDK, Gradle ou Node local)

```bash
# 1. Rodar toda a suíte (Java check + Evals + Cross-Model + Auditor de Segurança)
docker compose run --rm lab npm run demo

# 2. Rodar os testes JUnit 5 do microserviço Java 21 + Spring Boot 3.5
docker compose run --rm lab gradle test --no-daemon

# 3. Limpeza total ao finalizar (remove container, imagem local e volume de cache)
docker compose down --rmi local -v
```

### Usando sem `API_KEY` extra (IDE / CLI autenticados)
Se você já usa **GitHub Copilot, Claude Code, Gemini CLI, Cursor ou Antigravity**, aponte o agente autenticado da sua IDE diretamente para `.agents/skills/spring-idempotency-review/SKILL.md` sobre `PaymentController.java`. O lab também é *provider-agnostic* caso queira rodar evals ao vivo via `.env` (`ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY` ou `LLM_BASE_URL` com Ollama).

---

## Branches Passo a Passo

| Branch | Foco Didático |
| :--- | :--- |
| `01-skill-ruim-vs-boa` | Base Java 21 + Spring Boot 3.5 (`PaymentController`) + anti-padrão `bad-spring-helper` |
| `02-padrao-agentskills-io` | Skill `spring-idempotency-review` em 3 níveis (`SKILL.md`, `references/`, `scripts/`) |
| `03-evals-com-vs-sem-skill` | Suíte `evals/evals.json` + `skill-eval-runner.js` (Baseline vs Ruim vs Boa) |
| `04-cross-model-e-upgrade` | `cross-model-benchmark.js` (Small/Fast vs Mid vs Frontier Upgrade + teste de ablação) |
| `05-auditoria-seguranca-skills` | Fixture maliciosa isolada em `security-fixtures/` + `skill-security-auditor.js` + `demo.js` |

---

## Fontes e Projetos Oficiais
- **Agent Skills Open Specification:** https://agentskills.io
- **Anthropic Official Skills Repository:** https://github.com/anthropics/skills
- **Anthropic Engineering — Equipping agents for the real world with Agent Skills:** https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills
- **NVIDIA SkillSpector (Open-Source Skill Security Scanner):** https://github.com/NVIDIA/SkillSpector
