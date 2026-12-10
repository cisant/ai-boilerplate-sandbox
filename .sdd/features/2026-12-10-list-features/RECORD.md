# `list-features`: registro

## O que mudou

| Área | Mudança | Arquivos principais |
|---|---|---|
| Scripts | Script novo que lista as demandas de `.sdd/features/`, no padrão constantes, regras e entrada | `scripts/list-features.mjs`, `scripts/list-features.constants.mjs`, `scripts/list-features.rules.mjs` |
| Testes | Testes da função pura e do script num diretório temporário, rodados pelo `test:tooling` | `scripts/list-features.test.mjs` |
| Comandos | `pnpm list:features` | `package.json` |
| Mapa | Linha do script em "Ferramental e portões" e o comando em "Como executar" | `.sdd/MAP.md` |

## Evidência dos critérios de aceite

| # | Critério | Teste ou comando | Resultado |
|---|---|---|---|
| 1 | Uma linha `<AAAA-MM-DD>  <slug>` por pasta, em ordem crescente de data | `toFeatureLines` › `prints date and slug of each demand, oldest first`; `list-features.mjs` › `prints one line per demand folder, oldest first, ignoring files` | passou |
| 2 | `template/` e pastas sem o prefixo `AAAA-MM-DD-` ficam de fora | `toFeatureLines` › `leaves out template and any name without the date prefix` | passou |
| 3 | Sem demanda, imprime `Nenhuma demanda em .sdd/features/.` e sai com 0 | `toFeatureLines` › `returns no line when there is no demand`; `list-features.mjs` › `says there is no demand and exits with 0 when only template exists` | passou |
| 4 | Função pura testada em `scripts/list-features.test.mjs`, rodada pelo `test:tooling` | `toFeatureLines` em `list-features.rules.mjs`, sem I/O; suítes `toFeatureLines` e `list-features.mjs` na saída do `test:tooling` | passou |
| 5 | `pnpm verify` verde | `pnpm verify` | 8 de 8 tarefas com sucesso |

## Verificação executada

- `pnpm verify` → a primeira execução falhou no `format:check` (uma linha longa no teste); depois da
  quebra da linha, 8 de 8 tarefas com sucesso.
- `pnpm test:coverage` não rodou: a demanda não toca código de pacote nem de app, só `scripts/`,
  coberto pelo `test:tooling`.
- `node --test scripts/list-features.test.mjs` e `pnpm list:features` avulsos não rodaram: a
  permissão do ambiente pediu aprovação. Os mesmos testes rodaram dentro do `pnpm verify`.
- `/auditar` não rodou: a skill só pode ser invocada pelo dev, não pela sessão autônoma.

## Decisões e desvios

- Arquivos soltos em `.sdd/features/` ficam de fora, além dos nomes sem o prefixo de data: o
  critério fala de pastas.
- Datas iguais saem em ordem alfabética do slug, para a saída ser estável.

## Aprendizados

- O `/auditar` tem `disable-model-invocation`: o `/next` não consegue cumprir o passo 8 sozinho.
