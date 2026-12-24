/**
 * Exact Excel number format codes extracted from the reference workbooks in assets/docs.
 */
export const EXCEL_NUM_FMTS = {
  /** Standard Excel short date (numFmtId 14) */
  DATE_SHORT: 'dd/mm/yyyy',
  /** Kwanza currency format used in MADEIRA/TANDU-FAR DEZEMBRO.xlsx */
  KWANZA: '#,##0\\ "Kz"',
  /** Percentage format with 1 decimal place used in Metas / Vendedores / Dashboard */
  PERCENT_1: '0.0%',
  /** Accounting format used in RELATÓRIO MENSAL MADEIRA/TANDU-FAR.xlsx (numFmtId 164) */
  ACCOUNTING_EUR_ORIGINAL: '_-* #,##0.00\\ _€_-;\\-* #,##0.00\\ _€_-;_-* "-"??\\ _€_-;_-@_-',
  /** Integer format */
  INTEGER: '0',
} as const;
