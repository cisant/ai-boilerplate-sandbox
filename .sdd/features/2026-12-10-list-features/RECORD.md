# `list-features`: registro

## O que mudou

| Área | Mudança | Arquivos principais |
|---|---|---|
| Scripts | Novo script que lista as demandas de `.sdd/features/` como `<AAAA-MM-DD>  <slug>`, da mais antiga para a mais recente, no padrão constantes, regras e entrada | `scripts/list-features.mjs`, `scripts/list-features.constants.mjs`, `scripts/list-features.rules.mjs` |
| Testes | Testes da regra pura e do script num diretório temporário, rodados pelo `test:tooling` | `scripts/list-features.test.mjs` |
| Tarefas | `pnpm list:features` | `package.json` |
| Documentação | Linha do script em "Ferramental e portões" e o comando em "Como executar" | `.sdd/MAP.md` |

## Evidência dos critérios de aceite

| # | Critério | Teste ou comando | Resultado |
|---|---|---|---|
| 1 | Uma linha `<AAAA-MM-DD>  <slug>` por pasta, em ordem crescente de data | `listFeatureLines` › "formats each demand as "<date>  <slug>" in ascending date order"; `list-features.mjs` › "prints one line per demand folder, oldest first, ignoring files" | Passou |
| 2 | `template/` e nomes sem `AAAA-MM-DD-` ficam de fora | `listFeatureLines` › "leaves out template/ and names without the AAAA-MM-DD- prefix" | Passou |
| 3 | Sem demanda, imprime `Nenhuma demanda em .sdd/features/.` e sai com 0 | `listFeatureLines` › "returns no line when there is no demand"; `list-features.mjs` › "prints the empty message and exits 0 when there is no demand" e "... when .sdd/features/ does not exist" | Passou |
| 4 | Função pura testada, rodada pelo `test:tooling` | `listFeatureLines` recebe nomes e devolve linhas, sem I/O; o glob `scripts/*.test.mjs` do `test:tooling` inclui o teste | `pnpm test:tooling`: 237 testes, 0 falhas |
| 5 | `pnpm verify` verde | `pnpm verify` | 8 de 8 tarefas com sucesso |

## Verificação executada

- `pnpm verify` → 8 de 8 tarefas com sucesso; `test:tooling` com 237 testes e 0 falhas.
- A primeira rodada falhou no `format:check` (linha longa no teste). Quebrei a linha e a segunda
  rodada passou.
- `pnpm test:coverage` não rodou: nenhum pacote ou app mudou, e os scripts da raiz rodam no
  `test:tooling`.
- `pnpm list:features` não rodou à mão: a permissão do ambiente não liberou o comando. O
  comportamento real do script está provado pelos testes que o executam num diretório temporário.
- `/auditar`: aprovado, sem Alta nem Média.

## Decisões e desvios

- O nome da branch não é `feat/1-list-features`: essa branch ainda existe no remoto, do PR fechado
  de uma tentativa anterior, e reaproveitar o nome exigiria push forçado.
- Corrigi as três Baixas do `/auditar`: a ordenação deixou de depender do locale (ordem de unidade
  de código sobre a linha, que começa pela data de largura fixa), os `?? ''` que nunca rodavam
  saíram, e um teste novo cobre `.sdd/features/` ausente.
- As duas decisões pendentes do `/auditar` (argumento de linha de comando como caminho externo,
  `security.md` §1; `code.md` §4 e §6 em scripts de ferramental) valem para todos os scripts da
  raiz, não só para este. A issue manda seguir o padrão dos scripts existentes. Por isso as duas
  foram para uma issue `status:draft` e não bloquearam esta entrega.

## Aprendizados

- Os `.mjs` da raiz não passam pelo typecheck (o lint usa `disableTypeChecked`), então guardas como
  `?? ''` para `noUncheckedIndexedAccess` não servem a nenhum tipo neles.
