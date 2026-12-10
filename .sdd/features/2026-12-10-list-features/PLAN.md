# `list-features`: plano

## Problema

Para saber quais demandas já passaram pelo repositório, hoje é preciso listar `.sdd/features/` à mão
e ignorar a pasta `template/`.

## Origem

- **Issue:** `#1` (modo autônomo)
- **Design de referência:** não há interface.

## Escopo

- **Dentro:** script `scripts/list-features.mjs` no padrão dos outros scripts da pasta (constantes,
  regras e entrada em arquivos separados), teste com `node:test` rodado pelo `test:tooling`, script
  `list:features` no `package.json` da raiz, e o `MAP.md` atualizado com o comando novo.
- **Fora:** dependência nova, mudança em `.github/`, `.claude/` ou `.githooks/`.
- **Perguntas abertas do brief que esta demanda toca:** nenhuma.
- **Dependência externa:** nenhuma.

## Conhecimento lido

- `.sdd/knowledge/contexts/code.md` e `.sdd/knowledge/contexts/security.md`.
- Padrão de referência: `scripts/check-unicode.*.mjs` e `scripts/check-licenses.*.mjs`.
- Nenhum outro gatilho de `knowledge/README.md` casa (sem consulta, dependência externa, esquema ou
  flag).

## Critérios de aceite

| # | Critério (Dado / Quando / Então) | Verificado por |
|---|---|---|
| 1 | Dadas pastas de demanda em `.sdd/features/`, quando roda `pnpm list:features`, então imprime uma linha `<AAAA-MM-DD>  <slug>` por pasta, em ordem crescente de data | `scripts/list-features.test.mjs`: teste da função pura e teste do script num diretório temporário |
| 2 | Dadas `template/` e pastas sem o prefixo `AAAA-MM-DD-`, então elas ficam de fora | `scripts/list-features.test.mjs`: teste da função pura |
| 3 | Sem nenhuma demanda, imprime `Nenhuma demanda em .sdd/features/.` e sai com código 0 | `scripts/list-features.test.mjs`: teste do script num diretório só com `template/` |
| 4 | A função que decide e ordena é pura (lista de nomes → linhas) e tem os testes acima, rodados pelo `test:tooling` | `scripts/list-features.rules.mjs` sem I/O; `pnpm test:tooling` |
| 5 | `pnpm verify` verde | `pnpm verify` |

## Execução

| # | Caminho | O que faz | Depende de |
|---|---|---|---|
| 1 | `scripts/list-features.test.mjs` | Testes dos critérios 1 a 4, escritos antes do código | |
| 2 | `scripts/list-features.constants.mjs` | Pasta das demandas, padrão do nome e mensagem de vazio | |
| 3 | `scripts/list-features.rules.mjs` | `toFeatureLines(names)`: filtra pelo prefixo de data e ordena | 2 |
| 4 | `scripts/list-features.mjs` | Lê as pastas de `.sdd/features/` e imprime as linhas ou a mensagem de vazio | 2, 3 |
| 5 | `package.json` | Script `list:features` | 4 |
| 6 | `.sdd/MAP.md` | Linha do script em "Ferramental e portões" e o comando em "Como executar" | 5 |

## Verificação

- `pnpm test:tooling`
- `pnpm verify`
- `pnpm list:features`

## Riscos

Nenhuma ação de alto risco do contrato §2. Não toca portão nem dependência: sem `gate:human`.
