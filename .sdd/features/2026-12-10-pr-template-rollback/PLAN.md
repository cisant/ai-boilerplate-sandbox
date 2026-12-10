# `pr-template-rollback`: plano

## Problema

O template de PR não lembra quem abre o PR de dizer se a mudança precisa de rollback manual.

## Origem

- **Issue:** `#3` (modo autônomo)
- **Design de referência:** não há interface.

## Escopo

- **Dentro:** um item de rollback, último do checklist "Definição de pronto" de
  `.github/pull_request_template.md`, e o teste que confere o item, no `scripts/scripts.test.mjs`
  rodado pelo `test:tooling`.
- **Fora:** qualquer outro arquivo de `.github/`, dependência nova, `.claude/` e `.githooks/`.
- **Perguntas abertas do brief que esta demanda toca:** nenhuma.
- **Dependência externa:** nenhuma.

## Conhecimento lido

- `.sdd/knowledge/contexts/code.md` e `.sdd/knowledge/contexts/security.md` (§6, portões).
- Padrão de referência: o bloco `.github/CODEOWNERS` de `scripts/scripts.test.mjs`, que lê um
  arquivo do repositório e confere o conteúdo.
- Nenhum outro gatilho de `knowledge/README.md` casa.

## Critérios de aceite

| # | Critério (Dado / Quando / Então) | Verificado por |
|---|---|---|
| 1 | `.github/pull_request_template.md` tem exatamente o item `- [ ] Rollback: a mudança pode ser revertida só com o revert do PR, ou o passo manual está descrito acima.`, uma vez, como último item do primeiro checklist (o que começa em "Critérios de aceite atendidos") | `scripts/scripts.test.mjs`, bloco `.github/pull_request_template.md`, rodado pelo `pnpm test:tooling` |
| 2 | Nenhum outro arquivo de `.github/` muda | `git diff --name-only main...HEAD -- .github` lista só o template |
| 3 | `pnpm verify` verde | `pnpm verify` |

## Execução

| # | Caminho | O que faz | Depende de |
|---|---|---|---|
| 1 | `scripts/scripts.test.mjs` | Testes do critério 1, escritos antes da mudança | |
| 2 | `.github/pull_request_template.md` | Item de rollback no fim do primeiro checklist | 1 |

## Verificação

- `pnpm test:tooling`
- `pnpm verify`
- `git diff --name-only main...HEAD -- .github`

## Riscos

Toca um portão (`.github/`): leva `gate:human`, o merge é do dev. Nenhuma outra ação de alto risco
do contrato §2.
