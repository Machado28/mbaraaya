/**
 * Pure formula builders for GestaoUnidade workbooks (MADEIRA & TANDU-FAR DEZEMBRO.xlsx).
 */

export const DASHBOARD_FORMULAS = {
  monthlyGoalUnits: () => 'IFERROR(VLOOKUP(TEXT(TODAY(),"mmmm"),Metas!A:B,2,FALSE),0)',
  unitsSold: () => 'SUM(Vendas!D:D)',
  revenueKz: () => 'SUM(Vendas!F:F)',
  costKz: () => 'SUM(Vendas!E:E)',
  grossProfitKz: () => 'SUM(Vendas!G:G)',
  goalAchievementPct: () => 'IFERROR(B5/B4,0)',
  pendingReceivableKz: () => 'SUMIF(Vendas!H:H,"Pendente",Vendas!F:F)',
} as const;

export function saleGrossProfitFormula(row: number): string {
  return `IF(F${row}="","",F${row}-(D${row}*E${row}))`;
}

export function monthlyDateRangeSumIfs(
  sheetName: string,
  sumColumn: string,
  dateColumn = 'A',
): string {
  return (
    `SUMIFS(${sheetName}!${sumColumn}:${sumColumn},` +
    `${sheetName}!${dateColumn}:${dateColumn},">="&DATE(YEAR(TODAY()),ROW()-3,1),` +
    `${sheetName}!${dateColumn}:${dateColumn},"<"&EDATE(DATE(YEAR(TODAY()),ROW()-3,1),1))`
  );
}

export function goalAchievementFormula(row: number): string {
  return `IFERROR(D${row}/B${row},0)`;
}

export function sellerMetricFormula(sumColumn: 'D' | 'F' | 'G', row: number): string {
  return `IF(A${row}="","",SUMIF(Vendas!I:I,A${row},Vendas!${sumColumn}:${sumColumn}))`;
}

export function sellerGoalPctFormula(row: number): string {
  return `IFERROR(C${row}/B${row},0)`;
}

export function monthlyEstimatedResultFormula(row: number): string {
  return `D${row}-E${row}`;
}
