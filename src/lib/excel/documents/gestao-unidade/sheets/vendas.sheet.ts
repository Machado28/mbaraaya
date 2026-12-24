import type ExcelJS from 'exceljs';
import type { ManagementWorkbookProfile } from '../../../catalog/unit-profiles';
import { WorksheetHelper } from '../../../core/base-worksheet-helper';
import { toExcelUtcDate } from '../../../core/excel-types';
import { saleGrossProfitFormula } from '../../../formulas/gestao-unidade.formulas';
import type { GestaoUnidadeStyleSet } from '../gestao-unidade.styles';
import type { GestaoUnidadeInput } from '../gestao-unidade.types';

const VENDAS_HEADERS = [
  'Data',
  'Cliente',
  'Modelo',
  'Qtd.',
  'Custo Unit. (Kz)',
  'Venda Total (Kz)',
  'Lucro Bruto (Kz)',
  'Pagamento',
  'Vendedor',
  'Observação',
] as const;

export function buildVendasSheet(
  workbook: ExcelJS.Workbook,
  input: GestaoUnidadeInput,
  profile: ManagementWorkbookProfile,
  styles: GestaoUnidadeStyleSet,
): void {
  const sheet = workbook.addWorksheet('Vendas', {
    properties: { defaultRowHeight: 12 },
  });
  const helper = new WorksheetHelper(sheet);

  helper.setColumnWidths({
    1: 10.86,
    2: 32.29,
    3: 18.57,
    4: 5.71,
    5: 18.86,
    6: 17.86,
    7: 16.0,
    8: 13.14,
    9: 12.43,
    10: 16.0,
  });

  helper.freezeRows(3, { showGridLines: false });
  helper.configurePageSetup({
    orientation: 'portrait',
    paperSize: 9,
    margins: { left: 0.75, right: 0.75, top: 1, bottom: 1, header: 0.5, footer: 0.5 },
  });

  helper.mergeAndStyle(1, 1, 10, 1, 'REGISTO DE VENDAS', styles.compactBanner);

  VENDAS_HEADERS.forEach((label, index) => {
    helper.setCell(
      index + 1,
      3,
      label,
      index === 1 ? styles.headerCellCompactLeft : styles.headerCellCompact,
    );
  });

  const formulaRows = Math.max(
    input.sales.length,
    input.salesFormulaRowCount ?? profile.defaultSalesFormulaRows,
  );
  const lastRow = 3 + formulaRows;

  for (let i = 0; i < formulaRows; i++) {
    const row = 4 + i;
    const sale = input.sales[i];

    if (sale) {
      const isYellow = sale.highlightRow === true;
      const dateStyle = isYellow ? styles.saleDateYellow : styles.saleDate;
      const textLeftStyle = isYellow ? styles.saleTextLeftYellow : styles.saleTextLeft;
      const centerStyle = isYellow ? styles.saleCenterYellow : styles.saleCenter;
      const kzStyle = isYellow ? styles.saleKzYellow : styles.saleKz;
      const grossProfit = sale.totalSaleKz - sale.quantity * sale.unitCostKz;

      helper.setCell(1, row, toExcelUtcDate(sale.date), dateStyle);
      helper.setCell(2, row, sale.customer, textLeftStyle);
      helper.setCell(3, row, sale.model, centerStyle);
      helper.setCell(4, row, sale.quantity, centerStyle);
      helper.setCell(5, row, sale.unitCostKz, kzStyle);
      helper.setCell(6, row, sale.totalSaleKz, kzStyle);
      helper.setFormula(7, row, saleGrossProfitFormula(row), grossProfit, kzStyle);
      helper.setCell(8, row, sale.paymentStatus ?? null, centerStyle);
      helper.setCell(9, row, sale.seller ?? null, centerStyle);
      helper.setCell(10, row, sale.notes ?? null, centerStyle);
    } else {
      // Pre-populated formula row ready for manual Excel entry
      helper.setFormula(7, row, saleGrossProfitFormula(row), '', styles.saleKz);
    }
  }

  // Dropdown validation for Pagamento column H4:H{lastRow}
  for (let row = 4; row <= lastRow; row++) {
    sheet.getCell(row, 8).dataValidation = {
      type: 'list',
      allowBlank: true,
      formulae: ['"Pago,Pendente,Parcial"'],
    };
  }

  sheet.autoFilter = `A3:J${lastRow}`;
}
