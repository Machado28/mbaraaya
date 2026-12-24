import { cellAddress, columnNumberToLetter } from '../core/excel-address';

/**
 * Pure formula builders for CONTROLO ENTRADAS E SAIDAS GERAL.
 * Preserves 100% of the Excel formula logic across daily side-by-side blocks.
 */

export function remainingStockFormula(
  existingCol: number,
  inCol: number,
  outCol: number,
  row: number,
): string {
  return `${cellAddress(existingCol, row)}+${cellAddress(inCol, row)}-${cellAddress(outCol, row)}`;
}

export function blockTotalRowStockFormula(
  stockRemainingCol: number,
  tanduRemainingCol: number,
  madeiraRemainingCol: number,
  row: number,
): string {
  return `${cellAddress(stockRemainingCol, row)}+${cellAddress(tanduRemainingCol, row)}+${cellAddress(madeiraRemainingCol, row)}`;
}

export function carryForwardFormula(previousRemainingCol: number, row: number): string {
  return cellAddress(previousRemainingCol, row);
}

export function columnSumFormula(col: number, startRow: number, endRow: number): string {
  const letter = columnNumberToLetter(col);
  return `SUM(${letter}${startRow}:${letter}${endRow})`;
}
