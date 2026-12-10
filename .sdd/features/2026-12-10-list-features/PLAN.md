# `list-features`: plano

## Problema

Para saber quais demandas já passaram pelo repositório, hoje é preciso listar `.sdd/features/` à mão
e ignorar a pasta `template/`.

## Origem

- **Issue:** `#1` (modo autônomo)
- **Design de referência:** não se aplica (sem interface)

## Escopo

- **Dentro:** script `scripts/list-features.mjs` no padrão dos outros scripts da pasta (constantes,
  regras e entrada em arquivos separados), teste com `node:test` em
  `scripts/list-features.test.mjs`, tarefa `pnpm list:features` no `package.json` e a linha do
  script no `MAP.md`.
- **Fora:** dependência nova, mudança em `.github/`, `.claude/` ou `.githooks/`.
- **Perguntas abertas do brief que esta demanda toca:** nenhuma.
- **Dependência externa:** nenhuma.

## Conhecimento lido

- `.sdd/knowledge/contexts/code.md` e `.sdd/knowledge/contexts/security.md`.
- Padrão de referência: `scripts/check-unicode.mjs`, `.constants.mjs`, `.rules.mjs` e `.test.mjs`.
- Nenhum outro contexto, playbook, ADR ou threat model é acionado (sem milestone, sem dependência
  externa, sem dado).

## Critérios de aceite

| # | Critério (Dado / Quando / Então) | Verificado por |
|---|---|---|
| 1 | Dadas pastas de demanda em `.sdd/features/`, quando roda `pnpm list:features`, então imprime uma linha `<AAAA-MM-DD>  <slug>` por pasta, em ordem crescente de data | `scripts/list-features.test.mjs`: teste da regra (formato e ordem) e teste do script num diretório temporário |
| 2 | Dadas a pasta `template/` e pastas sem prefixo `AAAA-MM-DD-`, então elas ficam de fora | `scripts/list-features.test.mjs`: teste da regra |
| 3 | Sem nenhuma demanda, imprime `Nenhuma demanda em .sdd/features/.` e sai com código 0 | `scripts/list-features.test.mjs`: teste da regra e teste do script num diretório só com `template/` |
| 4 | A função que decide e ordena é pura (recebe nomes, devolve linhas), testada pelos três critérios acima e rodada pelo `test:tooling` | `listFeatureLines` em `scripts/list-features.rules.mjs`; `pnpm test:tooling` inclui `scripts/*.test.mjs` |
| 5 | `pnpm verify` verde | `pnpm verify` |

## Execução

| # | Caminho | O que faz | Depende de |
|---|---|---|---|
| 1 | `scripts/list-features.test.mjs` | Testes dos critérios 1 a 3, escritos antes do código | |
| 2 | `scripts/list-features.constants.mjs` | Padrão do nome de demanda, pasta e mensagem de lista vazia | 1 |
| 3 | `scripts/list-features.rules.mjs` | `listFeatureLines(names)`: filtra, ordena e formata | 2 |
| 4 | `scripts/list-features.mjs` | Entrada: lê as pastas de `.sdd/features/` e imprime | 3 |
| 5 | `package.json` | Tarefa `list:features` | 4 |
| 6 | `.sdd/MAP.md` | Linha do script em "Ferramental e portões" e o comando em "Como executar" | 5 |

## Verificação

- `pnpm verify`
- `pnpm list:features` à mão no repositório
- `pnpm test:coverage` não se aplica: nenhum pacote ou app muda (os scripts da raiz rodam no
  `test:tooling`).

## Riscos

Nenhuma ação de alto risco do contrato §2. Não toca portão, dependência, login nem dado pessoal:
sem `gate:human`.
