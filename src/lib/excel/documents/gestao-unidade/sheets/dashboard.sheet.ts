import type ExcelJS from 'exceljs';
import { WorksheetHelper } from '../../../core/base-worksheet-helper';
import { DASHBOARD_FORMULAS } from '../../../formulas/gestao-unidade.formulas';
import type { GestaoUnidadeStyleSet } from '../gestao-unidade.styles';
import type { GestaoUnidadeInput } from '../gestao-unidade.types';

export function buildDashboardSheet(
  workbook: ExcelJS.Workbook,
  input: GestaoUnidadeInput,
  styles: GestaoUnidadeStyleSet,
): void {
  const sheet = workbook.addWorksheet('Dashboard', {
    properties: { defaultRowHeight: 15 },
  });
  const helper = new WorksheetHelper(sheet);

  helper.setColumnWidths({ 1: 20.5, 2: 17.2 });
  helper.freezeRows(2, { showGridLines: false });
  helper.configurePageSetup({
    orientation: 'portrait',
    paperSize: 9,
    margins: { left: 0.75, right: 0.75, top: 1, bottom: 1, header: 0.5, footer: 0.5 },
  });

  sheet.getRow(1).height = 23.25;
  helper.mergeAndStyle(
    1,
    1,
    10,
    1,
    'MBARAYA — PAINEL DE GESTÃO DE VENDAS DE MOTORIZADAS',
    styles.titleBanner,
  );

  helper.setCell(1, 3, 'Indicador', styles.headerCell);
  helper.setCell(2, 3, 'Valor', styles.headerCell);

  const refMonth = input.referenceMonth ?? new Date().getUTCMonth() + 1;
  const monthGoal = input.goals?.find((g) => g.month === refMonth)?.goalUnits ?? 0;
  const totalQty = input.sales.reduce((acc, s) => acc + s.quantity, 0);
  const totalRevenue = input.sales.reduce((acc, s) => acc + s.totalSaleKz, 0);
  const totalUnitCostSum = input.sales.reduce((acc, s) => acc + s.unitCostKz, 0);
  const totalGrossProfit = input.sales.reduce(
    (acc, s) => acc + (s.totalSaleKz - s.quantity * s.unitCostKz),
    0,
  );
  const goalPct = monthGoal > 0 ? totalQty / monthGoal : 0;
  const pendingReceivable = input.sales
    .filter((s) => s.paymentStatus === 'Pendente')
    .reduce((acc, s) => acc + s.totalSaleKz, 0);

  const rows: Array<{
    row: number;
    label: string;
    formula: string;
    result: number;
    style: Partial<ExcelJS.Style>;
  }> = [
    { row: 4, label: 'Meta mensal (motas)', formula: DASHBOARD_FORMULAS.monthlyGoalUnits(), result: monthGoal, style: styles.dashboardValueInt },
    { row: 5, label: 'Motas vendidas', formula: DASHBOARD_FORMULAS.unitsSold(), result: totalQty, style: styles.dashboardValueInt },
    { row: 6, label: 'Faturamento (Kz)', formula: DASHBOARD_FORMULAS.revenueKz(), result: totalRevenue, style: styles.dashboardValueKz },
    { row: 7, label: 'Custo das motas (Kz)', formula: DASHBOARD_FORMULAS.costKz(), result: totalUnitCostSum, style: styles.dashboardValueKz },
    { row: 8, label: 'Lucro bruto (Kz)', formula: DASHBOARD_FORMULAS.grossProfitKz(), result: totalGrossProfit, style: styles.dashboardValueKz },
    { row: 9, label: '% da meta', formula: DASHBOARD_FORMULAS.goalAchievementPct(), result: goalPct, style: styles.dashboardValuePct },
    { row: 10, label: 'Valor a receber (Kz)', formula: DASHBOARD_FORMULAS.pendingReceivableKz(), result: pendingReceivable, style: styles.dashboardValueKz },
  ];

  for (const r of rows) {
    helper.setCell(1, r.row, r.label, styles.dashboardLabel);
    helper.setFormula(2, r.row, r.formula, r.result, r.style);
  }

  helper.setCell(1, 12, 'Instrução:', styles.instructionTag);
  helper.mergeAndStyle(
    2,
    12,
    10,
    12,
    'Preencha as abas Vendas, Estoque, Metas e Despesas. O painel atualiza automaticamente.',
    styles.instructionText,
  );
}
