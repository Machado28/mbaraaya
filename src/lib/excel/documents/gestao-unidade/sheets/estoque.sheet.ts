import type ExcelJS from 'exceljs';
import { WorksheetHelper } from '../../../core/base-worksheet-helper';
import { toExcelUtcDate } from '../../../core/excel-types';
import type { GestaoUnidadeStyleSet } from '../gestao-unidade.styles';
import type { GestaoUnidadeInput } from '../gestao-unidade.types';

const ESTOQUE_HEADERS = [
  'Modelo',
  'Chassis',
  'Data Entrada',
  'Fornecedor',
  'Custo Unit. (Kz)',
  'Preço Venda (Kz)',
  'Estado',
  'Observação',
] as const;

export function buildEstoqueSheet(
  workbook: ExcelJS.Workbook,
  input: GestaoUnidadeInput,
  styles: GestaoUnidadeStyleSet,
): void {
  const sheet = workbook.addWorksheet('Estoque', {
    properties: { defaultRowHeight: 15 },
  });
  const helper = new WorksheetHelper(sheet);

  helper.setColumnWidths({
    1: 18,
    2: 22,
    3: 18.86,
    4: 22,
    5: 20,
    6: 23,
    7: 17.43,
    8: 25,
  });

  helper.freezeRows(3, { showGridLines: false });
  helper.configurePageSetup({
    orientation: 'portrait',
    paperSize: 9,
    margins: { left: 0.75, right: 0.75, top: 1, bottom: 1, header: 0.5, footer: 0.5 },
  });

  sheet.getRow(1).height = 23.25;
  helper.mergeAndStyle(1, 1, 8, 1, 'CONTROLO DE ESTOQUE', styles.titleBanner);

  ESTOQUE_HEADERS.forEach((label, index) => {
    helper.setCell(index + 1, 3, label, styles.headerCell);
  });

  const items = input.inventory ?? [];
  items.forEach((item, index) => {
    const row = 4 + index;
    helper.setCell(1, row, item.model, styles.bodyCenter);
    helper.setCell(2, row, item.chassis, styles.bodyCenter);
    helper.setCell(3, row, toExcelUtcDate(item.entryDate), styles.bodyDate);
    helper.setCell(4, row, item.supplier ?? null, styles.bodyCenter);
    helper.setCell(5, row, item.unitCostKz, styles.bodyKz);
    helper.setCell(6, row, item.salePriceKz, styles.bodyKz);
    helper.setCell(7, row, item.status, styles.bodyCenter);
    helper.setCell(8, row, item.notes ?? null, styles.bodyCenter);
  });

  const lastRow = Math.max(303, 3 + items.length);
  for (let row = 4; row <= lastRow; row++) {
    sheet.getCell(row, 7).dataValidation = {
      type: 'list',
      allowBlank: true,
      formulae: ['"Disponível,Vendido,Reservado,Em oficina"'],
    };
  }

  sheet.autoFilter = `A3:H${lastRow}`;
}
