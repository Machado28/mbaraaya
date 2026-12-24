import type { CatalogModelItem } from '../../catalog/models.catalog';

export interface StockFlowValues {
  existing?: number | null;
  inQty?: number | null;
  outQty?: number | null;
}

export interface DailyProductMovement {
  modelName: string;
  stock?: StockFlowValues;
  tanduFar?: StockFlowValues;
  madeira?: StockFlowValues;
}

export interface ControloGeralDayBlock {
  /** ISO date string (YYYY-MM-DD) or Date */
  date: Date | string;
  motorcycles: DailyProductMovement[];
  motors: DailyProductMovement[];
  /**
   * When true (default for day > 0), EXISTENTE cells link to the previous day's RESTANTE.
   * Set false only if explicitly overriding starting balance for a specific day.
   */
  carryForwardFromPrevious?: boolean;
}

export interface ControloGeralSheetInput {
  /** Sheet name (e.g. "Plan4", "Plan1", "Plan2") */
  name: string;
  /** Daily blocks rendered side-by-side (16 columns stride each: 15 content + 1 blank separator) */
  days: ControloGeralDayBlock[];
  /** Optional custom model catalogs; defaults to the 33 motorizadas + 10 motores from assets/docs */
  motorcycleCatalog?: readonly CatalogModelItem[];
  motorCatalog?: readonly CatalogModelItem[];
  /** Zoom scale (55 for Plan4, 70 for Plan1/Plan2) */
  zoomScale?: number;
  activeTab?: boolean;
  /** Fit-to-page landscape setup (used by Plan4) */
  fitLandscape?: boolean;
}

export interface ControloGeralInput {
  /** Company header line 1 (default: "MBARAYA COMÉRCIO E SERVIÇOS, LDA") */
  companyName?: string;
  /** Subtitle line 2 (default: "CONTROLO DIÁRIO DOS PRODUTOS DO DIRETOR GERAL") */
  reportTitle?: string;
  /** Sheets to generate (defaults to Plan4, Plan1, Plan2) */
  sheets: ControloGeralSheetInput[];
  /** Optional output filename */
  filename?: string;
}

export const CONTROLO_BLOCK_WIDTH = 15;
export const CONTROLO_BLOCK_STRIDE = 16; // 15 data cols + 1 empty gap col
