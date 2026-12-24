import type ExcelJS from 'exceljs';
import type { ManagementWorkbookProfile } from '../../../catalog/unit-profiles';
import { WorksheetHelper } from '../../../core/base-worksheet-helper';
import { toExcelUtcDate } from '../../../core/excel-types';
import type { GestaoUnidadeStyleSet } from '../gestao-unidade.styles';
import type { GestaoUnidadeInput } from '../gestao-unidade.types';

const COMPACT_HEADERS = ['Data', 'Descrição', 'Valor (Kz)', 'Responsável', 'Observação'] as const;
const CATEGORIZED_HEADERS = [
  'Data',
  'Categoria',
  'Descrição',
  'Valor (Kz)',
  'Responsável',
  'Observação',
] as const;

export function buildDespesasSheet(
  workbook: ExcelJS.Workbook,
  input: GestaoUnidadeInput,
  profile: ManagementWorkbookProfile,
  styles: GestaoUnidadeStyleSet,
): void {
  const isCategorized = profile.expenseLayout === 'categorized';
  const colCount = isCategorized ? 6 : 5;
  const headers = isCategorized ? CATEGORIZED_HEADERS : COMPACT_HEADERS;

  const sheet = workbook.addWorksheet('Despesas', {
    properties: { defaultRowHeight: isCategorized ? 12.75 : 15 },
  });
  const helper = new WorksheetHelper(sheet);

  if (isCategorized) {
    helper.setColumnWidths({
      1: 16,
      2: 19.86,
      3: 27.43,
      4: 23.29,
      5: 22,
      6: 25,
    });
  } else {
    helper.setColumnWidths({
      1: 14,
      2: 30,
      3: 20.29,
      4: 21.43,
      5: 25,
    });
  }

  helper.freezeRows(3, { showGridLines: false, zoomScale: profile.despesasZoom });
  helper.configurePageSetup({
    orientation: 'portrait',
    paperSize: 9,
    margins: { left: 0.75, right: 0.75, top: 1, bottom: 1, header: 0.5, footer: 0.5 },
  });

  helper.mergeAndStyle(
    1,
    1,
    colCount,
    1,
    'REGISTO DE DESPESAS',
    isCategorized ? styles.headerCell10 : styles.subtitleBanner,
  );

  headers.forEach((label, index) => {
    helper.setCell(
      index + 1,
      3,
      label,
      isCategorized ? styles.headerCell10 : styles.headerCell,
    );
  });

  const expenses = input.expenses ?? [];
  expenses.forEach((exp, index) => {
    const row = 4 + index;
    helper.setCell(1, row, toExcelUtcDate(exp.date), styles.bodyDate);
    if (isCategorized) {
      helper.setCell(2, row, exp.category ?? null, styles.bodyCenter);
      helper.setCell(3, row, exp.description, styles.bodyCenter);
      helper.setCell(4, row, exp.amountKz, styles.bodyKz);
      helper.setCell(5, row, exp.responsible ?? null, styles.bodyCenter);
      helper.setCell(6, row, exp.notes ?? null, styles.bodyCenter);
    } else {
      helper.setCell(2, row, exp.description, styles.bodyCenter);
      helper.setCell(3, row, exp.amountKz, styles.bodyKz);
      helper.setCell(4, row, exp.responsible ?? null, styles.bodyCenter);
      helper.setCell(5, row, exp.notes ?? null, styles.bodyCenter);
    }
  });

  const lastRow = Math.max(302, 3 + expenses.length);
  const lastCol = isCategorized ? 'F' : 'E';
  sheet.autoFilter = `A3:${lastCol}${lastRow}`;
}
