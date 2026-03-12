# Contributing to QuestFit / Contribuindo com o QuestFit

Thank you for your interest in contributing! / Obrigado pelo interesse em contribuir!

---

## 🇧🇷 Guia de Contribuição (Português)

### Pré-requisitos

- Node.js 20+
- pnpm 9+
- Conta no [Neon](https://neon.tech) (gratuito)
- Git configurado com seu usuário e e-mail

### Fluxo de Trabalho

1. Faça um **fork** do repositório
2. Crie uma branch a partir de `main` usando o padrão de nomenclatura:
   ```
   feat/nome-da-feature
   fix/descricao-do-bug
   docs/o-que-foi-documentado
   chore/tarefa-de-manutencao
   ```
3. Faça suas alterações com commits atômicos e bem descritos
4. Abra um **Pull Request** para a branch `main`
5. Aguarde a revisão de ao menos 1 maintainer

### Padrão de Commits (Conventional Commits)

Todos os commits devem seguir o padrão [Conventional Commits](https://www.conventionalcommits.org/):

```
<tipo>(<escopo>): <descrição curta em imperativo>

[corpo opcional]

[rodapé opcional: BREAKING CHANGE ou refs]
```

**Tipos:**
| Tipo | Quando usar |
|------|------------|
| `feat` | Nova funcionalidade |
| `fix` | Correção de bug |
| `docs` | Apenas documentação |
| `style` | Formatação, sem mudança de lógica |
| `refactor` | Refatoração sem nova feature nem fix |
| `test` | Adição ou correção de testes |
| `chore` | Tarefas de build, CI, deps |
| `perf` | Melhoria de performance |

**Escopos disponíveis:**
```
auth       → autenticação e autorização
xp         → sistema de XP, níveis, conquistas
workout    → módulo de treino
diet       → módulo de dieta/nutrição
cardio     → módulo de cardio
party      → treino em grupo
ranking    → rankings e leaderboards
profile    → perfil do usuário
settings   → configurações
theme      → sistema de temas
i18n       → internacionalização
db         → schema e migrações
api        → rotas da API
ui         → componentes de UI genéricos
```

**Exemplos corretos:**
```
feat(workout): adicionar suporte a exercícios de calistenia com PR por reps
fix(xp): corrigir cap diário que não aplicava silenciosamente
docs(readme): atualizar instruções de setup do Neon
refactor(diet): extrair cálculo de macros para lib/anamnesis.ts
test(xp): adicionar testes de boundary para cálculo de nível
chore(deps): atualizar prisma para 5.14.0
```

**Exemplos incorretos:**
```
fix: correção                    ❌ (sem escopo, descrição vaga)
feat(workout): Adicionei XP      ❌ (não usar passado, usar imperativo)
update stuff                     ❌ (sem tipo, sem escopo)
```

### Regras de Código

- **TypeScript strict** — sem `any` explícito
- **Zod** para validação de todos os inputs de API Route
- **Prisma** para todas as queries — sem SQL raw salvo em casos justificados
- Funções de cálculo (XP, TMB, TDEE) devem ter testes unitários
- Sem `console.log` em produção — use variáveis de ambiente para debug
- CSS via **Tailwind** — sem estilos inline ou arquivos `.css` adicionais
- Componentes de UI isolados em `src/components/ui/`

### Testes

```bash
pnpm test          # roda todos os testes
pnpm test:watch    # modo watch
pnpm test:coverage # relatório de cobertura
```

Requisito mínimo: cobertura de 80% em `src/lib/` (lógica de negócio).

### Pull Request Checklist

Antes de abrir um PR, verifique:

- [ ] `pnpm lint` passa sem erros
- [ ] `pnpm type-check` passa sem erros
- [ ] Testes relevantes foram adicionados/atualizados
- [ ] `pnpm test` passa
- [ ] Documentação atualizada se necessário
- [ ] Sem secrets ou `.env` commitados

---

## 🇺🇸 Contribution Guide (English)

### Prerequisites

- Node.js 20+
- pnpm 9+
- [Neon](https://neon.tech) account (free tier)
- Git configured with your username and email

### Workflow

1. **Fork** the repository
2. Create a branch from `main` using the naming convention:
   ```
   feat/feature-name
   fix/bug-description
   docs/what-was-documented
   chore/maintenance-task
   ```
3. Make your changes with atomic, well-described commits
4. Open a **Pull Request** targeting `main`
5. Wait for review from at least 1 maintainer

### Commit Message Convention (Conventional Commits)

All commits must follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <short imperative description>

[optional body]

[optional footer: BREAKING CHANGE or issue refs]
```

**Types:**
| Type | When to use |
|------|------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `style` | Formatting, no logic change |
| `refactor` | Refactor without new feature or fix |
| `test` | Adding or fixing tests |
| `chore` | Build tasks, CI, dependencies |
| `perf` | Performance improvement |

**Available scopes:**
```
auth       → authentication & authorization
xp         → XP system, levels, achievements
workout    → workout module
diet       → diet/nutrition module
cardio     → cardio module
party      → group training
ranking    → leaderboards
profile    → user profile
settings   → app settings
theme      → theme system
i18n       → internationalization
db         → schema & migrations
api        → API routes
ui         → generic UI components
```

**Valid examples:**
```
feat(workout): add calisthenics PR tracking by reps
fix(xp): silent daily cap not being applied correctly
docs(readme): update Neon setup instructions
refactor(diet): extract macro calculation to lib/anamnesis.ts
test(xp): add boundary value tests for level calculation
chore(deps): upgrade prisma to 5.14.0
```

### Code Rules

- **TypeScript strict** — no explicit `any`
- **Zod** for all API Route input validation
- **Prisma** for all queries — no raw SQL except in justified edge cases
- Calculation functions (XP, BMR, TDEE) must have unit tests
- No `console.log` in production code
- CSS via **Tailwind** — no inline styles or extra `.css` files
- UI components isolated in `src/components/ui/`

### Tests

```bash
pnpm test          # run all tests
pnpm test:watch    # watch mode
pnpm test:coverage # coverage report
```

Minimum requirement: 80% coverage on `src/lib/` (business logic).

### Pull Request Checklist

Before opening a PR, verify:

- [ ] `pnpm lint` passes with no errors
- [ ] `pnpm type-check` passes with no errors
- [ ] Relevant tests added/updated
- [ ] `pnpm test` passes
- [ ] Documentation updated if needed
- [ ] No secrets or `.env` files committed

---

## 📋 Issue Labels / Labels de Issues

| Label | Meaning |
|-------|---------|
| `bug` | Something isn't working |
| `enhancement` | New feature request |
| `good first issue` | Good for newcomers / Boa para iniciantes |
| `help wanted` | Extra attention needed |
| `documentation` | Docs only |
| `wontfix` | This will not be worked on |
| `duplicate` | Already reported |

---

## 💬 Questions? / Dúvidas?

Open an issue or start a Discussion on GitHub.
Abra uma issue ou inicie uma Discussion no GitHub.

---

*QuestFit — CONTRIBUTING.md v1.0 • 2025*
