# Mapeamento Completo dos Documentos Excel (`assets/docs/`)

Este documento descreve o mapeamento exato de layout, cores, fontes, fórmulas, validações, formatação condicional e configuração de impressão dos 5 arquivos Excel originais em `assets/docs/`.

---

## 1. `CONTROLO ENTRADAS E SAIDAS GERAL DEZEMBRO.xlsx`

- **Classe geradora**: `ControloGeralWorkbookBuilder` (`src/lib/excel/documents/controlo-geral/controlo-geral.builder.ts`)
- **Função facade**: `generateControloGeral(input)`
- **Endpoint**: `POST /api/documents/controlo-geral`
- **Abas originais**: `Plan4` (12 blocos diários lado a lado, `A1:GI55`, zoom `55`, landscape fit-to-page), `Plan1` (7 blocos, zoom `70`), `Plan2` (7 blocos, zoom `70`).
- **Estrutura de cada bloco diário** (15 colunas + 1 coluna vazia separadora = passo de `16` colunas):
  - **Linha 1**: `MBARAYA COMÉRCIO E SERVIÇOS, LDA` (mesclada `1..15`, fundo azul `#9BC2E6`).
  - **Linha 2**: `CONTROLO DIÁRIO DOS PRODUTOS DO DIRETOR GERAL` (mesclada `1..14`, fundo `#9BC2E6`) + Data (col `15`, formato `dd/mm/yyyy`).
  - **Linha 3 (Grupos)**: `STOCK` (`1..6`, cinza `#BFBFBF`), `TANDU-FAR` (`7..10`, amarelo `#FFD966`), `MADEIRA` (`11..15`, dourado `#BF9000`).
  - **Linha 4 (Cabeçalhos)**: `Nº | MODELOS | EXISTENTE | ENTRADAS | SAIDAS | RESTANTE (×3) | TOTAL`.
  - **Linhas 5..37**: 33 modelos oficiais de motorizadas (`DEFAULT_MOTORCYCLE_MODELS`).
  - **Linha 38**: `TOTAL` (`=SUM(C5:C37)` ... `=SUM(O5:O37)`).
  - **Linha 39**: Linha separadora mesclada.
  - **Linhas 40..44**: Banner repetido + grupo `MOTORES` (`STOCK` cinza `#AEABAB`, `TANDU-FAR` `#FFD966`, `MADEIRA` verde `#548235`, data na col `15`).
  - **Linhas 45..54**: 10 modelos oficiais de motores (`DEFAULT_MOTOR_MODELS`).
  - **Linha 55**: `TOTAL` (`=SUM(C45:C54)` ... `=SUM(O45:O54)`).
- **Fórmulas**:
  - `RESTANTE`: `={EXISTENTE}{r}+{ENTRADAS}{r}-{SAIDAS}{r}`
  - `TOTAL`: `={REST_STOCK}{r}+{REST_TANDU}{r}+{REST_MADEIRA}{r}`
  - Carry-forward do dia anterior (quando `carryForwardFromPrevious !== false`): `={RESTANTE_DIA_ANTERIOR}{r}`
  - `TOTAL` vertical: `=SUM({col}{inicio}:{col}{fim})`
- **Tipografia**: `Arial Black` 11pt (negrito nos cabeçalhos/nomes de modelos, regular nos valores).

---

## 2. `MADEIRA DEZEMBRO.xlsx` e `TANDU-FAR DEZEMBRO.xlsx`

- **Classe geradora**: `GestaoUnidadeWorkbookBuilder` (`src/lib/excel/documents/gestao-unidade/gestao-unidade.builder.ts`)
- **Função facade**: `generateGestaoUnidade(input)`
- **Endpoint**: `POST /api/documents/gestao-unidade`
- **Reaproveitamento Clean Code**: Ambos os arquivos compartilham os **8 sheet builders** em `src/lib/excel/documents/gestao-unidade/sheets/`, diferenciados apenas por `UNIT_PROFILES[unit]` em `src/lib/excel/catalog/unit-profiles.ts`.
- **Paleta**: Corporativa Navy (`#1F4E78`), texto branco Calibri (18pt título / 11pt e 9pt cabeçalhos), borda `#D9E1F2`, cinza `#F2F2F2` (rótulos Dashboard), amarelo `#FFFF00` (linhas de fechamento diário `highlightRow: true`).
- **Diferença estrutural preservada**:
  - **MADEIRA** (`expenseLayout: 'compact'`): Aba `Despesas` com 5 colunas (`Data | Descrição | Valor (Kz) | Responsável | Observação`) → `Relatório Mensal` usa `Despesas!C:C`.
  - **TANDU-FAR** (`expenseLayout: 'categorized'`): Aba `Despesas` com 6 colunas (`Data | Categoria | Descrição | Valor (Kz) | Responsável | Observação`) → `Relatório Mensal` usa `Despesas!D:D`.
- **Abas e Fórmulas**:
  1. `Dashboard`: `B4` Meta mensal (`VLOOKUP`), `B5` Motas vendidas (`SUM`), `B6` Faturamento, `B7` Custo, `B8` Lucro bruto, `B9` `% da meta` (`IFERROR(B5/B4,0)`), `B10` Valor a receber (`SUMIF(Vendas!H:H,"Pendente",Vendas!F:F)`).
  2. `Vendas`: `G{r} = IF(F{r}="","",F{r}-(D{r}*E{r}))` + validação dropdown `"Pago,Pendente,Parcial"` + `autoFilter`.
  3. `Estoque`: Validação dropdown `"Disponível,Vendido,Reservado,Em oficina"` + `autoFilter`.
  4. `Metas`: 12 meses (`SUMIFS` por intervalo mensal dinâmico) + `IFERROR(D{r}/B{r},0)` + formatação condicional verde (`>= 1`, `#E2F0D9`).
  5. `Despesas`: 5 ou 6 colunas conforme perfil da unidade + `autoFilter`.
  6. `Vendedores`: `SUMIF` de unidades/faturamento/lucro + `IFERROR(C{r}/B{r},0)` + formatação condicional pêssego (`< 0.5`, `#FCE4D6`).
  7. `Relatório Mensal`: 12 meses (`SUMIFS` de Vendas e Despesas) + `D{r}-E{r}`.
  8. `Instruções`: Guia de uso mesclado `A:E` com altura `32.1pt`.
- **Correção aplicada em relação ao arquivo original**:
  - Em `TANDU-FAR DEZEMBRO.xlsx`, a célula `Vendas!G2094` possuía um erro de digitação (`E2093` em vez de `E2094`). O gerador usa sempre `E{r}` de forma consistente.

---

## 3. `RELATÓRIO MENSAL MADEIRA.xlsx` e `RELATÓRIO MENSAL TANDU-FAR.xlsx`

- **Classe geradora**: `RelatorioMensalWorkbookBuilder` (`src/lib/excel/documents/relatorio-mensal/relatorio-mensal.builder.ts`)
- **Função facade**: `generateRelatorioMensal(input)`
- **Endpoint**: `POST /api/documents/relatorio-mensal`
- **Reaproveitamento Clean Code**: Ambos usam a mesma classe, parametrizada por `UNIT_PROFILES[unit].monthlyReport`:
  - **MADEIRA**: Cabeçalho, coluna `DIA` e linha `GERAL` em **verde `#00B050`**; subtotais em azul claro `#BDD7EE`.
  - **TANDU-FAR**: Cabeçalho e coluna `DIA` em **azul claro `#B4C6E7`**; subtotais em `#BDD7EE`; linha `GERAL` em **azul médio `#8EA9DB`**.
- **Cabeçalho de impressão (`oddHeader`)**:
  - Esquerda: `EMPRESA: MBARAYA-COMÉRCIO` / `UNIDADE: MADEIRA` (ou `TANDU-FAR`)
  - Centro: `RELATÓRIO MENSAL` / `VENDA DE MOTORIZADA E MOTOR`
  - Direita: `{PERÍODO}` (ex.: `AGOSTO/2026`)
- **Blocos semanais e Fórmulas**:
  - Semanas: linhas `3..9` (`TOTAL` `10`), `12..18` (`TOTAL` `19`), `21..27` (`TOTAL` `28`), `30..36` (`TOTAL` `37`), `39..42` (`TOTAL` `43`).
  - `LUCRO RESTANTE` (`G{r}`): `=E{r}-F{r}`.
  - `TOTAL` semanal: `=SUM({col}{inicio}:{col}{fim})`.
  - `GERAL` (linha `46`): `={col}10+{col}19+{col}28+{col}37+{col}43`.
- **Correções aplicadas em relação aos arquivos originais**:
  - `RELATÓRIO MENSAL MADEIRA.xlsx` tinha fórmulas inconsistentes/ausentes em `E19`, `E37` (`SUM(A37:D37)`), `E43` (`SUM(A43:D43)`), `G43` (`SUM(A43:F43)`) e `E46`.
  - `RELATÓRIO MENSAL TANDU-FAR.xlsx` tinha fórmulas ausentes em `D43`, `E43`, `G43` e linhas manuais `G12..G18` / `G39`.
  - O gerador aplica as fórmulas corretas e uniformes em todas as linhas e totais.
