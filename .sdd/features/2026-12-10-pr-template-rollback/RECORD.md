# `pr-template-rollback`: registro

> No passado. Sem `Status:`, sem hash de commit, sem número de PR, sem lista de pendências. Dívida que
> sobrevive vai para `MAP.md` → "Dívidas conhecidas".

## O que mudou

| Área | Mudança | Arquivos principais |
|---|---|---|
| Template de PR | Item de rollback adicionado como último item de "Definição de pronto" | `.github/pull_request_template.md` |
| Testes do ferramental | Bloco que confere o item, a ocorrência única e a posição de último | `scripts/scripts.test.mjs` |

## Evidência dos critérios de aceite

| # | Critério | Teste ou comando | Resultado |
|---|---|---|---|
| 1 | Item exato, uma vez, último do primeiro checklist | `scripts/scripts.test.mjs`: `has the rollback item exactly once` e `ends the checklist that starts at "Critérios de aceite atendidos" with the rollback item`, pelo `pnpm verify` | Os dois falharam antes da mudança no template e passaram depois |
| 2 | Nenhum outro arquivo de `.github/` muda | `git diff --name-only main...HEAD -- .github` | Listou só `.github/pull_request_template.md` |
| 3 | `pnpm verify` verde | `pnpm verify` | 8 de 8 tarefas com sucesso; `test:tooling` com 229 testes passando e 0 falhas |

## Verificação executada

- `pnpm verify` com o teste novo e sem a mudança no template: falhou só nos dois testes novos (227
  passando, 2 falhando), como esperado.
- A primeira execução falhou no `format:check` (Prettier no teste novo); corrigido com `pnpm format`.
- `pnpm verify` depois da mudança: verde.
- `pnpm test:coverage` não rodou: a entrega não toca código de pacote nem de app, só o teste do
  ferramental (`node:test`), que não tem piso de cobertura.
- `/auditar` no escopo: nenhuma Alta nem Média. A Baixa (comparar pelo merge-base no critério 2)
  foi corrigida no `PLAN.md`.

## Decisões e desvios

- O teste entrou no bloco de testes de arquivos do repositório que já existe em
  `scripts/scripts.test.mjs`, ao lado do de `.github/CODEOWNERS`, em vez de um arquivo novo.

## Aprendizados

- Nesta sessão não interativa, `node --test` e `pnpm test:tooling` pediram aprovação, mas
  `pnpm verify` rodou; a saída longa foi salva em arquivo e filtrada com `grep` para achar os
  `not ok`.
