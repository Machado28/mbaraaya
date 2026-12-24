import type ExcelJS from 'exceljs';
import { PORTUGUESE_MONTHS } from '../../../catalog/months';
import { WorksheetHelper } from '../../../core/base-worksheet-helper';
import { toExcelUtcDate } from '../../../core/excel-types';
import {
  goalAchievementFormula,
  monthlyDateRangeSumIfs,
} from '../../../formulas/gestao-unidade.formulas';
import { GESTAO_COLORS, type GestaoUnidadeStyleSet } from '../gestao-unidade.styles';
import type { GestaoUnidadeInput } from '../gestao-unidade.types';

const METAS_HEADERS = [
  'Mês',
  'Meta (motas)',
  'Meta faturamento (Kz)',
  'Realizado (motas)',
  '% Atingido',
] as const;

export function buildMetasSheet(
  workbook: ExcelJS.Workbook,
  input: GestaoUnidadeInput,
  styles: GestaoUnidadeStyleSet,
): void {
  const sheet = workbook.addWorksheet('Metas', {
    properties: { defaultRowHeight: 15 },
  });
  const helper = new WorksheetHelper(sheet);

  helper.setColumnWidths({
    1: 16,
    2: 20,
    3: 22,
    4: 23.14,
    5: 23.29,
  });

  helper.freezeRows(2, { showGridLines: false });
  helper.configurePageSetup({
    orientation: 'portrait',
    paperSize: 9,
    margins: { left: 0.75, right: 0.75, top: 1, bottom: 1, header: 0.5, footer: 0.5 },
  });

  sheet.getRow(1).height = 23.25;
  helper.mergeAndStyle(1, 1, 5, 1, 'METAS MENSAIS', styles.titleBanner);

  METAS_HEADERS.forEach((label, index) => {
    helper.setCell(index + 1, 3, label, styles.headerCell);
  });

  const refYear = input.referenceYear ?? new Date().getUTCFullYear();
  const goalsByMonth = new Map((input.goals ?? []).map((g) => [g.month, g]));

  PORTUGUESE_MONTHS.forEach((monthName, idx) => {
    const monthNumber = idx + 1;
    const row = 4 + idx;
    const goal = goalsByMonth.get(monthNumber);

    const realizedUnits = input.sales
      .filter((s) => {
        const d = toExcelUtcDate(s.date);
        return d.getUTCFullYear() === refYear && d.getUTCMonth() + 1 === monthNumber;
      })
      .reduce((acc, s) => acc + s.quantity, 0);

    const goalUnits = goal?.goalUnits ?? null;
    const pct = goalUnits && goalUnits > 0 ? realizedUnits / goalUnits : 0;

    helper.setCell(1, row, monthName, styles.bodyCenter);
    helper.setCell(2, row, goalUnits, styles.bodyCenter);
    helper.setCell(3, row, goal?.goalRevenueKz ?? 0, styles.bodyKz);
    helper.setFormula(
      4,
      row,
      monthlyDateRangeSumIfs('Vendas', 'D'),
      realizedUnits,
      styles.bodyCenter,
    );
    helper.setFormula(5, row, goalAchievementFormula(row), pct, styles.bodyPct);
  });

  // Conditional formatting: E4:E15 >= 1 -> soft green (#E2F0D9)
  sheet.addConditionalFormatting({
    ref: 'E4:E15',
    rules: [
      {
        type: 'cellIs',
        priority: 1,
        operator: 'greaterThanOrEqual' as ExcelJS.CellIsOperators,
        formulae: [1],
        style: {
          fill: {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: GESTAO_COLORS.conditionalGreen },
          },
        },
      },
    ],
  });
}
