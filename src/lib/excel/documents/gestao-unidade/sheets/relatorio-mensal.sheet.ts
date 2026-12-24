import type ExcelJS from 'exceljs';
import { PORTUGUESE_MONTHS } from '../../../catalog/months';
import type { ManagementWorkbookProfile } from '../../../catalog/unit-profiles';
import { WorksheetHelper } from '../../../core/base-worksheet-helper';
import { toExcelUtcDate } from '../../../core/excel-types';
import {
  monthlyDateRangeSumIfs,
  monthlyEstimatedResultFormula,
} from '../../../formulas/gestao-unidade.formulas';
import type { GestaoUnidadeStyleSet } from '../gestao-unidade.styles';
import type { GestaoUnidadeInput } from '../gestao-unidade.types';

const RELATORIO_HEADERS = [
  'Mês',
  'Motas Vendidas',
  'Faturamento (Kz)',
  'Lucro Bruto (Kz)',
  'Despesas (Kz)',
  'Resultado Estimado (Kz)',
] as const;

export function buildRelatorioMensalDiretorSheet(
  workbook: ExcelJS.Workbook,
  input: GestaoUnidadeInput,
  profile: ManagementWorkbookProfile,
  styles: GestaoUnidadeStyleSet,
): void {
  const sheet = workbook.addWorksheet('Relatório Mensal', {
    properties: { defaultRowHeight: 15 },
  });
  const helper = new WorksheetHelper(sheet);

  helper.setColumnWidths({
    1: 16,
    2: 18,
    3: 20,
    4: 20,
    5: 18,
    6: 22,
  });

  helper.freezeRows(2, { showGridLines: false, zoomScale: profile.relatorioMensalZoom });
  helper.configurePageSetup({
    orientation: profile.monthlyReportOrientation,
    paperSize: 9,
    fitToPage: profile.monthlyReportFitToPage,
    fitToWidth: profile.monthlyReportFitToPage ? 1 : undefined,
    fitToHeight: profile.monthlyReportFitToPage ? 1 : undefined,
    margins: profile.monthlyReportFitToPage
      ? { left: 0.7, right: 0.7, top: 0.75, bottom: 0.75, header: 0.3, footer: 0.3 }
      : { left: 0.75, right: 0.75, top: 1, bottom: 1, header: 0.5, footer: 0.5 },
  });

  sheet.getRow(1).height = 23.25;
  helper.mergeAndStyle(1, 1, 6, 1, 'RELATÓRIO MENSAL DO DIRETOR', styles.titleBanner);

  RELATORIO_HEADERS.forEach((label, index) => {
    helper.setCell(index + 1, 3, label, styles.headerCell);
  });

  const refYear = input.referenceYear ?? new Date().getUTCFullYear();
  const expenseCol = profile.expenseAmountColumnLetter;

  PORTUGUESE_MONTHS.forEach((monthName, idx) => {
    const monthNumber = idx + 1;
    const row = 4 + idx;

    const monthSales = input.sales.filter((s) => {
      const d = toExcelUtcDate(s.date);
      return d.getUTCFullYear() === refYear && d.getUTCMonth() + 1 === monthNumber;
    });
    const monthExpenses = (input.expenses ?? []).filter((e) => {
      const d = toExcelUtcDate(e.date);
      return d.getUTCFullYear() === refYear && d.getUTCMonth() + 1 === monthNumber;
    });

    const units = monthSales.reduce((acc, s) => acc + s.quantity, 0);
    const revenue = monthSales.reduce((acc, s) => acc + s.totalSaleKz, 0);
    const grossProfit = monthSales.reduce(
      (acc, s) => acc + (s.totalSaleKz - s.quantity * s.unitCostKz),
      0,
    );
    const expensesSum = monthExpenses.reduce((acc, e) => acc + e.amountKz, 0);
    const estimated = grossProfit - expensesSum;

    helper.setCell(1, row, monthName, styles.bodyCenter);
    helper.setFormula(2, row, monthlyDateRangeSumIfs('Vendas', 'D'), units, styles.bodyCenter);
    helper.setFormula(3, row, monthlyDateRangeSumIfs('Vendas', 'F'), revenue, styles.bodyKz);
    helper.setFormula(4, row, monthlyDateRangeSumIfs('Vendas', 'G'), grossProfit, styles.bodyKz);
    helper.setFormula(5, row, monthlyDateRangeSumIfs('Despesas', expenseCol), expensesSum, styles.bodyKz);
    helper.setFormula(6, row, monthlyEstimatedResultFormula(row), estimated, styles.bodyKz);
  });
}
