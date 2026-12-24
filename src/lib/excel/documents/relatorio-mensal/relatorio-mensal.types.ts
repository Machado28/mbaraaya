import type { UnitCode } from '../../core/excel-types';

export interface RelatorioMensalDayEntry {
  /** Day of the month (1..31) */
  day: number;
  motorcyclesSold?: number | null;
  motorsSold?: number | null;
  revenue?: number | null;
  profit?: number | null;
  expenses?: number | null;
}

export interface RelatorioMensalWeek {
  days: RelatorioMensalDayEntry[];
}

export interface RelatorioMensalInput {
  unit: UnitCode;
  /** e.g. "AGOSTO/2026" or "DEZEMBRO/2026" */
  periodLabel: string;
  /** Up to 5 weeks matching rows (3..9), (12..18), (21..27), (30..36), (39..42) */
  weeks: RelatorioMensalWeek[];
  /** Optional custom filename without/with .xlsx */
  filename?: string;
}

export const WEEKLY_ROW_BLOCKS = [
  { startRow: 3, endRow: 9, totalRow: 10 },
  { startRow: 12, endRow: 18, totalRow: 19 },
  { startRow: 21, endRow: 27, totalRow: 28 },
  { startRow: 30, endRow: 36, totalRow: 37 },
  { startRow: 39, endRow: 42, totalRow: 43 },
] as const;

export const GRAND_TOTAL_ROW = 46;
export const SUBTOTAL_ROWS: readonly number[] = WEEKLY_ROW_BLOCKS.map((b) => b.totalRow);
