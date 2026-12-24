// Core utilities & base classes
export { BaseWorkbookBuilder } from './core/base-workbook-builder';
export { WorksheetHelper } from './core/base-worksheet-helper';
export { cellAddress, columnLetterToNumber, columnNumberToLetter, rangeAddress } from './core/excel-address';
export { applyExcelTint, argb, OFFICE_THEME_2013 } from './core/excel-color';
export { EXCEL_NUM_FMTS } from './core/excel-formats';
export { mbarayaDocuments, MbarayaDocumentFactory } from './core/excel-registry';
export type { DocumentInputMap } from './core/excel-registry';
export type {
  DocumentKind,
  ExpenseSheetLayout,
  GeneratedExcelResult,
  InventoryStatus,
  PaymentStatus,
  StockUnitCode,
  UnitCode,
} from './core/excel-types';
export { toExcelUtcDate, XLSX_MIME_TYPE } from './core/excel-types';

// Catalogs & profiles
export {
  DEFAULT_MOTOR_MODELS,
  DEFAULT_MOTORCYCLE_MODELS,
} from './catalog/models.catalog';
export type { CatalogModelItem } from './catalog/models.catalog';
export { getMonthNamePt, PORTUGUESE_MONTHS } from './catalog/months';
export { getUnitProfile, UNIT_PROFILES } from './catalog/unit-profiles';
export type { UnitProfile } from './catalog/unit-profiles';

// Pure formula helpers
export * from './formulas/controlo-geral.formulas';
export * from './formulas/gestao-unidade.formulas';
export * from './formulas/relatorio-mensal.formulas';

// Document builders & facade functions
export {
  ControloGeralWorkbookBuilder,
  generateControloGeral,
} from './documents/controlo-geral/controlo-geral.builder';
export type {
  ControloGeralDayBlock,
  ControloGeralInput,
  ControloGeralSheetInput,
  DailyProductMovement,
  StockFlowValues,
} from './documents/controlo-geral/controlo-geral.types';

export {
  generateGestaoUnidade,
  GestaoUnidadeWorkbookBuilder,
} from './documents/gestao-unidade/gestao-unidade.builder';
export type {
  ExpenseRecordInput,
  GestaoUnidadeInput,
  InventoryItemInput,
  MonthlyGoalInput,
  SaleRecordInput,
  SellerRecordInput,
} from './documents/gestao-unidade/gestao-unidade.types';

export {
  generateRelatorioMensal,
  RelatorioMensalWorkbookBuilder,
} from './documents/relatorio-mensal/relatorio-mensal.builder';
export type {
  RelatorioMensalDayEntry,
  RelatorioMensalInput,
  RelatorioMensalWeek,
} from './documents/relatorio-mensal/relatorio-mensal.types';
