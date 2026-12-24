export type UnitCode = 'MADEIRA' | 'TANDU-FAR';
export type StockUnitCode = 'STOCK' | UnitCode;
export type PaymentStatus = 'Pago' | 'Pendente' | 'Parcial';
export type InventoryStatus = 'Disponível' | 'Vendido' | 'Reservado' | 'Em oficina';
export type ExpenseSheetLayout = 'compact' | 'categorized';

export type DocumentKind = 'controlo-geral' | 'gestao-unidade' | 'relatorio-mensal';

export interface GeneratedExcelResult {
  buffer: Buffer;
  filename: string;
  mimeType: string;
  documentKind: DocumentKind;
}

export const XLSX_MIME_TYPE =
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

/**
 * Converts a Date or ISO date string (YYYY-MM-DD) into a UTC midnight Date
 * so Excel serial dates never shift by timezone offset.
 */
export function toExcelUtcDate(input: Date | string): Date {
  if (input instanceof Date) {
    return new Date(Date.UTC(input.getUTCFullYear(), input.getUTCMonth(), input.getUTCDate()));
  }

  const trimmed = input.trim();
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(trimmed);
  if (isoMatch) {
    const [, year, month, day] = isoMatch;
    return new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
  }

  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) {
    throw new Error(`Invalid date value: "${input}"`);
  }
  return new Date(Date.UTC(parsed.getUTCFullYear(), parsed.getUTCMonth(), parsed.getUTCDate()));
}
