/**
 * Official product catalogs mapped 100% from:
 * assets/docs/CONTROLO ENTRADAS E SAIDAS GERAL DEZEMBRO.xlsx (Plan4)
 */

export interface CatalogModelItem {
  /** Column "Nº" as shown in the spreadsheet (null when intentionally blank in template) */
  displayNumber: number | null;
  /** Exact model label used in Column "MODELOS" / "MOTORES" */
  name: string;
}

export const DEFAULT_MOTORCYCLE_MODELS: readonly CatalogModelItem[] = [
  { displayNumber: 1, name: 'LK-50' },
  { displayNumber: 2, name: 'LK-5X' },
  { displayNumber: 3, name: 'LK-80B' },
  { displayNumber: 4, name: 'BD-50' },
  { displayNumber: 5, name: 'BD-180' },
  { displayNumber: 6, name: 'KW-Y' },
  { displayNumber: 7, name: 'KW-L.ALTA' },
  { displayNumber: 8, name: 'BD-150' },
  { displayNumber: 9, name: 'KW-MALA' },
  { displayNumber: 10, name: 'KW-2F' },
  { displayNumber: 11, name: 'KW-150' },
  { displayNumber: 12, name: 'KW-175' },
  { displayNumber: 13, name: 'KW-200' },
  { displayNumber: 14, name: 'KW-PLUS' },
  { displayNumber: 15, name: 'KW-250' },
  { displayNumber: 16, name: 'KW-KTM' },
  { displayNumber: 17, name: 'KW-50B' },
  { displayNumber: 18, name: 'KW-180' },
  { displayNumber: 19, name: 'TVS STAR 100' },
  { displayNumber: 20, name: 'TVS HLX 100' },
  { displayNumber: 21, name: 'TVS HLX 125' },
  { displayNumber: 22, name: 'TVS KING' },
  { displayNumber: 23, name: 'BOXER 100' },
  { displayNumber: 24, name: 'BAJAJ TUK TUK' },
  { displayNumber: 25, name: 'AH-50 BAIXA' },
  { displayNumber: 26, name: 'KENBO' },
  { displayNumber: 27, name: 'AH-150' },
  { displayNumber: 28, name: 'AP-50' },
  { displayNumber: 29, name: 'LEO' },
  { displayNumber: 30, name: 'FENGHAO' },
  { displayNumber: 31, name: 'BOXER 125' },
  { displayNumber: 32, name: 'ROCH BAIXA' },
  { displayNumber: 33, name: 'YAMAHA-FZ' },
] as const;

export const DEFAULT_MOTOR_MODELS: readonly CatalogModelItem[] = [
  { displayNumber: 1, name: 'MOTOR KW-150' },
  { displayNumber: 2, name: 'MOTOR KW-200' },
  { displayNumber: 3, name: 'MOTOR KW-2F' },
  { displayNumber: 4, name: 'MOTOR LINGKEN 80B' },
  { displayNumber: 5, name: 'MOTOR BD-150' },
  { displayNumber: 6, name: 'MOTOR BD -150 SUPER' },
  { displayNumber: 7, name: 'MOTOR APOLLO-50' },
  { displayNumber: 8, name: 'MOTOR LINGKEN 50' },
  { displayNumber: null, name: 'MOTOR BALDEX-50' },
  { displayNumber: 9, name: 'MOTOR KAWISIKI-150' },
] as const;
