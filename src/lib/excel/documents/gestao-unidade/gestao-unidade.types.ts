import type {
  InventoryStatus,
  PaymentStatus,
  UnitCode,
} from '../../core/excel-types';

export interface SaleRecordInput {
  date: Date | string;
  customer: string;
  model: string;
  quantity: number;
  unitCostKz: number;
  totalSaleKz: number;
  paymentStatus?: PaymentStatus | null;
  seller?: string | null;
  notes?: string | null;
  /** Highlights the entire row yellow (#FFFF00), matching end-of-day closing rows */
  highlightRow?: boolean;
}

export interface InventoryItemInput {
  model: string;
  chassis: string;
  entryDate: Date | string;
  supplier?: string | null;
  unitCostKz: number;
  salePriceKz: number;
  status: InventoryStatus;
  notes?: string | null;
}

export interface MonthlyGoalInput {
  /** 1..12 (Janeiro..Dezembro) */
  month: number;
  goalUnits?: number | null;
  goalRevenueKz?: number | null;
}

export interface ExpenseRecordInput {
  date: Date | string;
  /** Used when unit layout is "categorized" (TANDU-FAR 6 columns) */
  category?: string | null;
  description: string;
  amountKz: number;
  responsible?: string | null;
  notes?: string | null;
}

export interface SellerRecordInput {
  name: string;
  goalUnits?: number | null;
}

export interface GestaoUnidadeInput {
  unit: UnitCode;
  /** Period/month label used in default filename, e.g. "DEZEMBRO" */
  monthLabel?: string;
  /** Reference year for precomputed cached values (formulas dynamically use YEAR(TODAY())) */
  referenceYear?: number;
  /** Reference month (1..12) for Dashboard cached values */
  referenceMonth?: number;
  sales: SaleRecordInput[];
  inventory?: InventoryItemInput[];
  goals?: MonthlyGoalInput[];
  expenses?: ExpenseRecordInput[];
  sellers?: SellerRecordInput[];
  /** Override pre-generated formula row count on Vendas sheet */
  salesFormulaRowCount?: number;
  /** Override pre-generated formula row count on Vendedores sheet */
  sellerFormulaRowCount?: number;
  filename?: string;
}
