import type ExcelJS from 'exceljs';
import { getUnitProfile } from '../../catalog/unit-profiles';
import { BaseWorkbookBuilder } from '../../core/base-workbook-builder';
import { WorksheetHelper } from '../../core/base-worksheet-helper';
import {
  dailyRemainingProfitFormula,
  grandTotalFormula,
  weeklySubtotalFormula,
} from '../../formulas/relatorio-mensal.formulas';
import { createRelatorioMensalStyles } from './relatorio-mensal.styles';
import {
  GRAND_TOTAL_ROW,
  type RelatorioMensalDayEntry,
  type RelatorioMensalInput,
  SUBTOTAL_ROWS,
  WEEKLY_ROW_BLOCKS,
} from './relatorio-mensal.types';

const HEADERS = [
  'DIA',
  'MOTORIZADAS ',
  'MOTOR ',
  'VAL. ARRECADADO',
  'LUCRO',
  'DESPESAS',
  'LUCRO RESTANTE',
] as const;

function numOrNull(value: number | null | undefined): number | null {
  return value === undefined || value === null ? null : value;
}

function sumField(
  days: readonly RelatorioMensalDayEntry[],
  getter: (d: RelatorioMensalDayEntry) => number,
): number {
  return days.reduce((acc, d) => acc + getter(d), 0);
}

/**
 * Generates "RELATÓRIO MENSAL MADEIRA.xlsx" and "RELATÓRIO MENSAL TANDU-FAR.xlsx"
 * with 100% matching visual design, print header/footer, margins, merges, and clean formulas.
 */
export class RelatorioMensalWorkbookBuilder extends BaseWorkbookBuilder<RelatorioMensalInput> {
  readonly documentKind = 'relatorio-mensal' as const;

  protected resolveFilename(input: RelatorioMensalInput): string {
    if (input.filename) {
      return input.filename.endsWith('.xlsx') ? input.filename : `${input.filename}.xlsx`;
    }
    return `RELATÓRIO MENSAL ${input.unit}.xlsx`;
  }

  protected buildSheets(workbook: ExcelJS.Workbook, input: RelatorioMensalInput): void {
    const profile = getUnitProfile(input.unit);
    const styles = createRelatorioMensalStyles(profile.monthlyReport);

    const sheet = workbook.addWorksheet('Plan1', {
      properties: { defaultRowHeight: 15 },
    });
    const helper = new WorksheetHelper(sheet);

    helper.setColumnWidths(profile.monthlyReport.columnWidths);
    helper.setViewOptions({ showGridLines: true, zoomScale: 110, activeTab: true });

    const oddHeader =
      `&LEMPRESA: &U${profile.companyHeader}&U\n` +
      `UNIDADE: &U${profile.displayName}` +
      `&C&"-,Negrito"&14RELATÓRIO MENSAL\nVENDA DE MOTORIZADA E MOTOR` +
      `&R&"-,Negrito"&20${input.periodLabel.toUpperCase()}`;

    helper.configurePageSetup({
      orientation: 'portrait',
      paperSize: 9,
      margins: {
        left: 0.2708333333333333,
        right: 0.09375,
        top: 0.9166666666666666,
        bottom: 0.4895833333333333,
        header: 0.31496062,
        footer: 0.31496062,
      },
      oddHeader,
    });

    // Row 1: merged banner B1:C1 "PRODUTOS VENDIDO"
    helper.mergeAndStyle(2, 1, 3, 1, 'PRODUTOS VENDIDO', styles.titleBanner);

    // Row 2: table headers A2:G2
    HEADERS.forEach((label, index) => {
      helper.setCell(index + 1, 2, label, styles.tableHeader);
    });

    // Accumulators for GERAL cached results
    let grandMotorcycles = 0;
    let grandMotors = 0;
    let grandRevenue = 0;
    let grandProfit = 0;
    let grandExpenses = 0;
    let grandRemaining = 0;

    WEEKLY_ROW_BLOCKS.forEach((block, weekIdx) => {
      const weekDays = input.weeks[weekIdx]?.days ?? [];
      const rowCount = block.endRow - block.startRow + 1;

      for (let i = 0; i < rowCount; i++) {
        const row = block.startRow + i;
        const entry = weekDays[i];

        helper.setCell(1, row, entry ? entry.day : null, styles.dayCell);
        helper.setCell(2, row, numOrNull(entry?.motorcyclesSold), styles.qtyCell);
        helper.setCell(3, row, numOrNull(entry?.motorsSold), styles.qtyCell);
        helper.setCell(
          4,
          row,
          numOrNull(entry?.revenue),
          weekIdx === 0 ? styles.moneyLeftCell : styles.moneyCell,
        );
        helper.setCell(
          5,
          row,
          numOrNull(entry?.profit),
          weekIdx === 0 ? styles.moneyLeftCell : styles.moneyCell,
        );
        helper.setCell(
          6,
          row,
          numOrNull(entry?.expenses),
          weekIdx === 0 ? styles.moneyLeftCell : styles.moneyCell,
        );

        const hasRowValues =
          entry !== undefined &&
          (entry.profit !== undefined || entry.expenses !== undefined);
        const remaining = (entry?.profit ?? 0) - (entry?.expenses ?? 0);

        helper.setFormula(
          7,
          row,
          dailyRemainingProfitFormula(row),
          hasRowValues ? remaining : 0,
          styles.moneyCell,
        );
      }

      const weekMotorcycles = sumField(weekDays, (d) => d.motorcyclesSold ?? 0);
      const weekMotors = sumField(weekDays, (d) => d.motorsSold ?? 0);
      const weekRevenue = sumField(weekDays, (d) => d.revenue ?? 0);
      const weekProfit = sumField(weekDays, (d) => d.profit ?? 0);
      const weekExpenses = sumField(weekDays, (d) => d.expenses ?? 0);
      const weekRemaining = weekProfit - weekExpenses;

      grandMotorcycles += weekMotorcycles;
      grandMotors += weekMotors;
      grandRevenue += weekRevenue;
      grandProfit += weekProfit;
      grandExpenses += weekExpenses;
      grandRemaining += weekRemaining;

      const tr = block.totalRow;
      helper.setCell(1, tr, 'TOTAL', styles.subtotalLabel);
      helper.setFormula(2, tr, weeklySubtotalFormula(2, block.startRow, block.endRow), weekMotorcycles, styles.subtotalQty);
      helper.setFormula(3, tr, weeklySubtotalFormula(3, block.startRow, block.endRow), weekMotors, styles.subtotalQty);
      helper.setFormula(4, tr, weeklySubtotalFormula(4, block.startRow, block.endRow), weekRevenue, styles.subtotalMoney);
      helper.setFormula(5, tr, weeklySubtotalFormula(5, block.startRow, block.endRow), weekProfit, styles.subtotalMoney);
      helper.setFormula(6, tr, weeklySubtotalFormula(6, block.startRow, block.endRow), weekExpenses, styles.subtotalMoney);
      helper.setFormula(7, tr, weeklySubtotalFormula(7, block.startRow, block.endRow), weekRemaining, styles.subtotalRemaining);
    });

    // Row 46: Grand total "GERAL"
    sheet.getRow(GRAND_TOTAL_ROW).height = 15.75;
    helper.setCell(1, GRAND_TOTAL_ROW, 'GERAL', styles.grandLabel);
    helper.setFormula(2, GRAND_TOTAL_ROW, grandTotalFormula(2, SUBTOTAL_ROWS), grandMotorcycles, styles.grandQty);
    helper.setFormula(3, GRAND_TOTAL_ROW, grandTotalFormula(3, SUBTOTAL_ROWS), grandMotors, styles.grandQty);
    helper.setFormula(4, GRAND_TOTAL_ROW, grandTotalFormula(4, SUBTOTAL_ROWS), grandRevenue, styles.grandMoney);
    helper.setFormula(5, GRAND_TOTAL_ROW, grandTotalFormula(5, SUBTOTAL_ROWS), grandProfit, styles.grandMoney);
    helper.setFormula(6, GRAND_TOTAL_ROW, grandTotalFormula(6, SUBTOTAL_ROWS), grandExpenses, styles.grandMoney);
    helper.setFormula(7, GRAND_TOTAL_ROW, grandTotalFormula(7, SUBTOTAL_ROWS), grandRemaining, styles.grandMoney);
  }
}

export async function generateRelatorioMensal(input: RelatorioMensalInput) {
  return new RelatorioMensalWorkbookBuilder().generate(input);
}
