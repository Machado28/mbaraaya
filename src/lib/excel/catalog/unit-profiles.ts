import { applyExcelTint, OFFICE_THEME_2013 } from '../core/excel-color';
import type { ExpenseSheetLayout, UnitCode } from '../core/excel-types';

export interface MonthlyReportVisualProfile {
  /** Primary header & day-column fill (Green for Madeira, Soft Blue for Tandu-Far) */
  headerFillArgb: string;
  /** Weekly subtotal row fill (Light Sky Blue for both) */
  subtotalFillArgb: string;
  /** Grand total ("GERAL") row fill */
  grandTotalFillArgb: string;
  /** Column widths matching the exact Excel templates (1-based columns A..G) */
  columnWidths: Record<number, number>;
}

export interface ManagementWorkbookProfile {
  expenseLayout: ExpenseSheetLayout;
  /** Column letter in Despesas sheet containing "Valor (Kz)" (C for compact, D for categorized) */
  expenseAmountColumnLetter: 'C' | 'D';
  /** Default number of pre-populated formula rows on Vendas sheet */
  defaultSalesFormulaRows: number;
  /** Default number of seller formula rows on Vendedores sheet */
  defaultSellerFormulaRows: number;
  /** Default active sheet index (0-based) */
  activeSheetIndex: number;
  /** Page orientation for Relatório Mensal sheet */
  monthlyReportOrientation: 'portrait' | 'landscape';
  monthlyReportFitToPage: boolean;
  /** Zoom scales per sheet */
  despesasZoom: number;
  vendedoresZoom?: number;
  relatorioMensalZoom?: number;
}

export interface UnitProfile {
  code: UnitCode;
  displayName: string;
  companyHeader: string;
  monthlyReport: MonthlyReportVisualProfile;
  management: ManagementWorkbookProfile;
}

const SUBTOTAL_BLUE = applyExcelTint(OFFICE_THEME_2013.accent1, 0.6); // #BDD7EE

export const UNIT_PROFILES: Record<UnitCode, UnitProfile> = {
  MADEIRA: {
    code: 'MADEIRA',
    displayName: 'MADEIRA',
    companyHeader: 'MBARAYA-COMÉRCIO',
    monthlyReport: {
      headerFillArgb: 'FF00B050', // Exact RGB green from RELATÓRIO MENSAL MADEIRA.xlsx
      subtotalFillArgb: SUBTOTAL_BLUE,
      grandTotalFillArgb: 'FF00B050',
      columnWidths: {
        1: 7.29,
        2: 13.86,
        3: 8.29,
        4: 18,
        5: 14.86,
        6: 15.43,
        7: 16.29,
      },
    },
    management: {
      expenseLayout: 'compact', // 5 cols: Data | Descrição | Valor (Kz) | Responsável | Observação
      expenseAmountColumnLetter: 'C',
      defaultSalesFormulaRows: 453, // rows 4..456
      defaultSellerFormulaRows: 50, // rows 4..53
      activeSheetIndex: 4, // Despesas
      monthlyReportOrientation: 'landscape',
      monthlyReportFitToPage: true,
      despesasZoom: 80,
    },
  },
  'TANDU-FAR': {
    code: 'TANDU-FAR',
    displayName: 'TANDU-FAR',
    companyHeader: 'MBARAYA-COMÉRCIO',
    monthlyReport: {
      headerFillArgb: applyExcelTint(OFFICE_THEME_2013.accent5, 0.6), // Exact soft blue from RELATÓRIO MENSAL TANDU-FAR.xlsx
      subtotalFillArgb: SUBTOTAL_BLUE,
      grandTotalFillArgb: applyExcelTint(OFFICE_THEME_2013.accent5, 0.4), // Exact medium blue
      columnWidths: {
        1: 7.29,
        2: 13.86,
        3: 8.29,
        4: 18,
        5: 18.14,
        6: 16.71,
        7: 18.14,
      },
    },
    management: {
      expenseLayout: 'categorized', // 6 cols: Data | Categoria | Descrição | Valor (Kz) | Responsável | Observação
      expenseAmountColumnLetter: 'D',
      defaultSalesFormulaRows: 500, // clean formula rows covering entered sales (original had 1887 with E2093 typo fixed)
      defaultSellerFormulaRows: 49, // rows 4..52
      activeSheetIndex: 1, // Vendas
      monthlyReportOrientation: 'portrait',
      monthlyReportFitToPage: false,
      despesasZoom: 80,
      vendedoresZoom: 80,
      relatorioMensalZoom: 80,
    },
  },
};

export function getUnitProfile(unit: UnitCode): UnitProfile {
  return UNIT_PROFILES[unit];
}
