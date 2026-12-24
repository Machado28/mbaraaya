import type ExcelJS from 'exceljs';
import type { ManagementWorkbookProfile } from '../../../catalog/unit-profiles';
import { WorksheetHelper } from '../../../core/base-worksheet-helper';
import {
  sellerGoalPctFormula,
  sellerMetricFormula,
} from '../../../formulas/gestao-unidade.formulas';
import { GESTAO_COLORS, type GestaoUnidadeStyleSet } from '../gestao-unidade.styles';
import type { GestaoUnidadeInput } from '../gestao-unidade.types';

const VENDEDORES_HEADERS = [
  'Vendedor',
  'Meta (motas)',
  'Motas vendidas',
  'Faturamento (Kz)',
  'Lucro (Kz)',
  '% Meta',
] as const;

export function buildVendedoresSheet(
  workbook: ExcelJS.Workbook,
  input: GestaoUnidadeInput,
  profile: ManagementWorkbookProfile,
  styles: GestaoUnidadeStyleSet,
): void {
  const sheet = workbook.addWorksheet('Vendedores', {
    properties: { defaultRowHeight: 15 },
  });
  const helper = new WorksheetHelper(sheet);

  helper.setColumnWidths({
    1: 22,
    2: 17.43,
    3: 19.57,
    4: 21.71,
    5: 18,
    6: 14,
  });

  helper.freezeRows(2, { showGridLines: false, zoomScale: profile.vendedoresZoom });
  helper.configurePageSetup({
    orientation: profile.vendedoresZoom ? 'landscape' : 'portrait',
    paperSize: 9,
    margins: { left: 0.75, right: 0.75, top: 1, bottom: 1, header: 0.5, footer: 0.5 },
  });

  sheet.getRow(1).height = 23.25;
  helper.mergeAndStyle(1, 1, 6, 1, 'DESEMPENHO DOS VENDEDORES', styles.titleBanner);

  VENDEDORES_HEADERS.forEach((label, index) => {
    helper.setCell(index + 1, 3, label, styles.headerCell);
  });

  const sellers = input.sellers ?? [];
  const totalRows = Math.max(
    sellers.length,
    input.sellerFormulaRowCount ?? profile.defaultSellerFormulaRows,
  );
  const lastRow = 3 + totalRows;

  for (let i = 0; i < totalRows; i++) {
    const row = 4 + i;
    const seller = sellers[i];

    if (seller) {
      const normalized = seller.name.trim().toUpperCase();
      const matchingSales = input.sales.filter(
        (s) => (s.seller ?? '').trim().toUpperCase() === normalized,
      );
      const units = matchingSales.reduce((acc, s) => acc + s.quantity, 0);
      const revenue = matchingSales.reduce((acc, s) => acc + s.totalSaleKz, 0);
      const profit = matchingSales.reduce(
        (acc, s) => acc + (s.totalSaleKz - s.quantity * s.unitCostKz),
        0,
      );
      const pct = seller.goalUnits && seller.goalUnits > 0 ? units / seller.goalUnits : 0;

      helper.setCell(1, row, seller.name, styles.bodyCenter);
      helper.setCell(2, row, seller.goalUnits ?? null, styles.bodyCenter);
      helper.setFormula(3, row, sellerMetricFormula('D', row), units, styles.bodyCenter);
      helper.setFormula(4, row, sellerMetricFormula('F', row), revenue, styles.bodyKz);
      helper.setFormula(5, row, sellerMetricFormula('G', row), profit, styles.bodyKz);
      helper.setFormula(6, row, sellerGoalPctFormula(row), pct, styles.bodyPct);
    } else {
      helper.setFormula(3, row, sellerMetricFormula('D', row), '', styles.bodyCenter);
      helper.setFormula(4, row, sellerMetricFormula('F', row), '', styles.bodyKz);
      helper.setFormula(5, row, sellerMetricFormula('G', row), '', styles.bodyKz);
      helper.setFormula(6, row, sellerGoalPctFormula(row), 0, styles.bodyPct);
    }
  }

  // Conditional formatting: F4:F{lastRow} < 0.5 -> soft peach (#FCE4D6)
  sheet.addConditionalFormatting({
    ref: `F4:F${lastRow}`,
    rules: [
      {
        type: 'cellIs',
        priority: 1,
        operator: 'lessThan',
        formulae: [0.5],
        style: {
          fill: {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: GESTAO_COLORS.conditionalPeach },
          },
        },
      },
    ],
  });
}
