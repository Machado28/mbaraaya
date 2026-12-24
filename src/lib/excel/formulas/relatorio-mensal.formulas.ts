import { columnNumberToLetter } from '../core/excel-address';

/**
 * Pure formula builders for RELATÓRIO MENSAL (MADEIRA & TANDU-FAR).
 * Preserves weekly subtotals, daily remaining profit, and grand total ("GERAL") logic.
 */

export function dailyRemainingProfitFormula(row: number): string {
  return `E${row}-F${row}`;
}

export function weeklySubtotalFormula(col: number, startRow: number, endRow: number): string {
  const letter = columnNumberToLetter(col);
  return `SUM(${letter}${startRow}:${letter}${endRow})`;
}

export function grandTotalFormula(col: number, subtotalRows: readonly number[]): string {
  const letter = columnNumberToLetter(col);
  return subtotalRows.map((r) => `${letter}${r}`).join('+');
}
