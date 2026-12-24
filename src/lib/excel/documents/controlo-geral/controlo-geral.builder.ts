import type ExcelJS from 'exceljs';
import {
  type CatalogModelItem,
  DEFAULT_MOTOR_MODELS,
  DEFAULT_MOTORCYCLE_MODELS,
} from '../../catalog/models.catalog';
import { BaseWorkbookBuilder } from '../../core/base-workbook-builder';
import { WorksheetHelper } from '../../core/base-worksheet-helper';
import { toExcelUtcDate } from '../../core/excel-types';
import {
  blockTotalRowStockFormula,
  carryForwardFormula,
  columnSumFormula,
  remainingStockFormula,
} from '../../formulas/controlo-geral.formulas';
import { createControloGeralStyles, type ControloGeralStyleSet } from './controlo-geral.styles';
import {
  CONTROLO_BLOCK_STRIDE,
  type ControloGeralDayBlock,
  type ControloGeralInput,
  type ControloGeralSheetInput,
  type DailyProductMovement,
  type StockFlowValues,
} from './controlo-geral.types';

const DEFAULT_COMPANY_NAME = 'MBARAYA COMÉRCIO E SERVIÇOS, LDA';
const DEFAULT_REPORT_TITLE = 'CONTROLO DIÁRIO DOS PRODUTOS DO DIRETOR GERAL';

const BLOCK_COL_WIDTHS = [
  4.29, // Nº
  29.71, // MODELOS / MOTORES
  15.43, // STOCK EXISTENTE
  14.86, // STOCK ENTRADAS
  10.43, // STOCK SAIDAS
  14.71, // STOCK RESTANTE
  15.43, // TANDU EXISTENTE
  14.86, // TANDU ENTRADAS
  10.43, // TANDU SAIDAS
  14.71, // TANDU RESTANTE
  15.43, // MADEIRA EXISTENTE
  14.86, // MADEIRA ENTRADAS
  10.43, // MADEIRA SAIDAS
  14.71, // MADEIRA RESTANTE
  15.0, // TOTAL
] as const;

const SUB_HEADERS_MOTO = [
  'Nº', 'MODELOS',
  'EXISTENTE', 'ENTRADAS', 'SAIDAS', 'RESTANTE',
  'EXISTENTE', 'ENTRADAS', 'SAIDAS', 'RESTANTE',
  'EXISTENTE', 'ENTRADAS', 'SAIDAS', 'RESTANTE',
  'TOTAL',
] as const;

const SUB_HEADERS_MOTOR = [
  'Nº', 'MOTORES',
  'EXISTENTE', 'ENTRADAS', 'SAIDAS', 'RESTANTE',
  'EXISTENTE', 'ENTRADAS', 'SAIDAS', 'RESTANTE',
  'EXISTENTE', 'ENTRADAS', 'SAIDAS', 'RESTANTE ',
  'TOTAL',
] as const;

interface BalanceMap {
  [modelName: string]: { stock: number; tanduFar: number; madeira: number };
}

/**
 * Generates "CONTROLO ENTRADAS E SAIDAS GERAL DEZEMBRO.xlsx"
 * matching 100% the 15-column daily side-by-side blocks, colors, fonts, merges,
 * MOTORIZADAS + MOTORES tables, day-to-day carry-forward formulas, and TOTAL rows.
 */
export class ControloGeralWorkbookBuilder extends BaseWorkbookBuilder<ControloGeralInput> {
  readonly documentKind = 'controlo-geral' as const;

  protected resolveFilename(input: ControloGeralInput): string {
    if (input.filename) {
      return input.filename.endsWith('.xlsx') ? input.filename : `${input.filename}.xlsx`;
    }
    return 'CONTROLO ENTRADAS E SAIDAS GERAL.xlsx';
  }

  protected buildSheets(workbook: ExcelJS.Workbook, input: ControloGeralInput): void {
    const styles = createControloGeralStyles();
    const companyName = input.companyName ?? DEFAULT_COMPANY_NAME;
    const reportTitle = input.reportTitle ?? DEFAULT_REPORT_TITLE;

    for (const sheetInput of input.sheets) {
      this.renderSheet(workbook, sheetInput, companyName, reportTitle, styles);
    }
  }

  private renderSheet(
    workbook: ExcelJS.Workbook,
    sheetInput: ControloGeralSheetInput,
    companyName: string,
    reportTitle: string,
    styles: ControloGeralStyleSet,
  ): void {
    const sheet = workbook.addWorksheet(sheetInput.name, {
      properties: { defaultRowHeight: 18.75 },
    });
    const helper = new WorksheetHelper(sheet);

    helper.setViewOptions({
      showGridLines: true,
      zoomScale: sheetInput.zoomScale ?? 55,
      activeTab: sheetInput.activeTab,
    });

    if (sheetInput.fitLandscape) {
      helper.configurePageSetup({
        orientation: 'landscape',
        paperSize: 9,
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 1,
        scale: 10,
      });
    } else {
      helper.configurePageSetup({
        orientation: 'portrait',
        paperSize: 9,
        margins: {
          left: 0.511811024,
          right: 0.511811024,
          top: 0.787401575,
          bottom: 0.787401575,
          header: 0.31496062,
          footer: 0.31496062,
        },
      });
    }

    const motoCatalog = sheetInput.motorcycleCatalog ?? DEFAULT_MOTORCYCLE_MODELS;
    const motorCatalog = sheetInput.motorCatalog ?? DEFAULT_MOTOR_MODELS;

    let prevMotoBalance: BalanceMap = {};
    let prevMotorBalance: BalanceMap = {};

    sheetInput.days.forEach((day, dayIndex) => {
      const startCol = dayIndex * CONTROLO_BLOCK_STRIDE + 1;
      const hasPrevDay = dayIndex > 0;
      const shouldCarry = hasPrevDay && (day.carryForwardFromPrevious ?? true);

      // Set column widths for this block + blank separator column
      BLOCK_COL_WIDTHS.forEach((width, offset) => {
        sheet.getColumn(startCol + offset).width = width;
      });
      sheet.getColumn(startCol + 15).width = 9.14;

      const dateObj = toExcelUtcDate(day.date);

      // --- SECTION 1: MOTORIZADAS ---
      const motoStartRow = 5;
      const motoTotalRow = motoStartRow + motoCatalog.length; // 38 with 33 models

      helper.mergeAndStyle(startCol, 1, startCol + 14, 1, companyName, styles.companyBanner);
      helper.mergeAndStyle(startCol, 2, startCol + 13, 2, reportTitle, styles.titleBanner);
      helper.setCell(startCol + 14, 2, dateObj, styles.dateBadge);

      helper.mergeAndStyle(startCol, 3, startCol + 5, 3, 'STOCK', styles.groupStockMoto);
      helper.mergeAndStyle(startCol + 6, 3, startCol + 9, 3, 'TANDU-FAR', styles.groupTandu);
      helper.mergeAndStyle(startCol + 10, 3, startCol + 14, 3, 'MADEIRA', styles.groupMadeiraMoto);

      this.renderSubHeaders(helper, startCol, 4, SUB_HEADERS_MOTO, styles, false);

      prevMotoBalance = this.renderModelRows({
        helper,
        startCol,
        prevStartCol: hasPrevDay ? startCol - CONTROLO_BLOCK_STRIDE : null,
        startRow: motoStartRow,
        catalog: motoCatalog,
        movements: day.motorcycles,
        shouldCarry,
        prevBalance: prevMotoBalance,
        styles,
        isMotorSection: false,
      });

      this.renderTotalRow(helper, startCol, motoStartRow, motoTotalRow - 1, motoTotalRow, styles, prevMotoBalance);

      // --- SEPARATOR ROW ---
      const sepRow = motoTotalRow + 1; // 39
      helper.mergeAndStyle(startCol, sepRow, startCol + 14, sepRow, null, styles.separatorRow);

      // --- SECTION 2: MOTORES ---
      const motorBannerRow = sepRow + 1; // 40
      const motorTitleRow = motorBannerRow + 2; // 42
      const motorGroupRow = motorTitleRow + 1; // 43
      const motorHeaderRow = motorGroupRow + 1; // 44
      const motorStartRow = motorHeaderRow + 1; // 45
      const motorTotalRow = motorStartRow + motorCatalog.length; // 55 with 10 models

      helper.mergeAndStyle(startCol, motorBannerRow, startCol + 14, motorBannerRow + 1, companyName, styles.companyBanner);
      helper.mergeAndStyle(startCol, motorTitleRow, startCol + 14, motorTitleRow, reportTitle, styles.titleBanner);

      helper.mergeAndStyle(startCol, motorGroupRow, startCol + 5, motorGroupRow, 'STOCK', styles.groupStockMotor);
      helper.mergeAndStyle(startCol + 6, motorGroupRow, startCol + 9, motorGroupRow, 'TANDU-FAR', styles.groupTandu);
      helper.mergeAndStyle(startCol + 10, motorGroupRow, startCol + 13, motorGroupRow, 'MADEIRA', styles.groupMadeiraMotor);
      helper.setCell(startCol + 14, motorGroupRow, dateObj, styles.dateBadge);

      this.renderSubHeaders(helper, startCol, motorHeaderRow, SUB_HEADERS_MOTOR, styles, true);

      prevMotorBalance = this.renderModelRows({
        helper,
        startCol,
        prevStartCol: hasPrevDay ? startCol - CONTROLO_BLOCK_STRIDE : null,
        startRow: motorStartRow,
        catalog: motorCatalog,
        movements: day.motors,
        shouldCarry,
        prevBalance: prevMotorBalance,
        styles,
        isMotorSection: true,
      });

      this.renderTotalRow(helper, startCol, motorStartRow, motorTotalRow - 1, motorTotalRow, styles, prevMotorBalance);
    });
  }

  private renderSubHeaders(
    helper: WorksheetHelper,
    startCol: number,
    row: number,
    labels: readonly string[],
    styles: ControloGeralStyleSet,
    isMotorSection: boolean,
  ): void {
    labels.forEach((label, offset) => {
      let style = styles.subHeader;
      if (!isMotorSection) {
        if (offset === 5 || offset === 9 || offset === 13) style = styles.subHeaderRestante;
        if (offset === 14) style = styles.subHeaderTotal;
      }
      helper.setCell(startCol + offset, row, label, style);
    });
  }

  private renderModelRows(params: {
    helper: WorksheetHelper;
    startCol: number;
    prevStartCol: number | null;
    startRow: number;
    catalog: readonly CatalogModelItem[];
    movements: readonly DailyProductMovement[];
    shouldCarry: boolean;
    prevBalance: BalanceMap;
    styles: ControloGeralStyleSet;
    isMotorSection: boolean;
  }): BalanceMap {
    const {
      helper,
      startCol,
      prevStartCol,
      startRow,
      catalog,
      movements,
      shouldCarry,
      prevBalance,
      styles,
      isMotorSection,
    } = params;

    const movementMap = new Map<string, DailyProductMovement>();
    for (const m of movements) {
      movementMap.set(m.modelName.trim().toUpperCase(), m);
    }

    const nextBalance: BalanceMap = {};

    catalog.forEach((item, index) => {
      const row = startRow + index;
      const move = movementMap.get(item.name.trim().toUpperCase());
      const prev = prevBalance[item.name] ?? { stock: 0, tanduFar: 0, madeira: 0 };

      helper.setCell(startCol, row, item.displayNumber, styles.dataNumber);
      helper.setCell(startCol + 1, row, item.name, styles.dataModelName);

      const stockRes = this.renderUnitGroup(
        helper, startCol + 2, prevStartCol !== null ? prevStartCol + 5 : null, row,
        move?.stock, shouldCarry, prev.stock, styles,
      );
      const tanduRes = this.renderUnitGroup(
        helper, startCol + 6, prevStartCol !== null ? prevStartCol + 9 : null, row,
        move?.tanduFar, shouldCarry, prev.tanduFar, styles,
      );
      const madeiraRes = this.renderUnitGroup(
        helper, startCol + 10, prevStartCol !== null ? prevStartCol + 13 : null, row,
        move?.madeira, shouldCarry, prev.madeira, styles,
      );

      const totalVal = stockRes + tanduRes + madeiraRes;
      helper.setFormula(
        startCol + 14,
        row,
        blockTotalRowStockFormula(startCol + 5, startCol + 9, startCol + 13, row),
        totalVal,
        isMotorSection ? styles.dataTotalMotor : styles.dataTotalMoto,
      );

      nextBalance[item.name] = { stock: stockRes, tanduFar: tanduRes, madeira: madeiraRes };
    });

    return nextBalance;
  }

  private renderUnitGroup(
    helper: WorksheetHelper,
    existingCol: number,
    prevRemainingCol: number | null,
    row: number,
    flow: StockFlowValues | undefined,
    shouldCarry: boolean,
    prevRemainingVal: number,
    styles: ControloGeralStyleSet,
  ): number {
    const inQty = flow?.inQty ?? null;
    const outQty = flow?.outQty ?? null;

    let existingVal: number;
    if (shouldCarry && prevRemainingCol !== null && flow?.existing === undefined) {
      existingVal = prevRemainingVal;
      helper.setFormula(
        existingCol,
        row,
        carryForwardFormula(prevRemainingCol, row),
        existingVal,
        styles.dataNumber,
      );
    } else {
      existingVal = flow?.existing ?? 0;
      helper.setCell(existingCol, row, flow?.existing ?? null, styles.dataNumber);
    }

    helper.setCell(existingCol + 1, row, inQty, styles.dataNumber);
    helper.setCell(existingCol + 2, row, outQty, styles.dataNumber);

    const remaining = existingVal + (inQty ?? 0) - (outQty ?? 0);
    helper.setFormula(
      existingCol + 3,
      row,
      remainingStockFormula(existingCol, existingCol + 1, existingCol + 2, row),
      remaining,
      styles.dataRemaining,
    );

    return remaining;
  }

  private renderTotalRow(
    helper: WorksheetHelper,
    startCol: number,
    sumStartRow: number,
    sumEndRow: number,
    totalRow: number,
    styles: ControloGeralStyleSet,
    balanceMap: BalanceMap,
  ): void {
    helper.setCell(startCol, totalRow, null, styles.totalRowNumber);
    helper.setCell(startCol + 1, totalRow, 'TOTAL', styles.totalRowLabel);

    const balances = Object.values(balanceMap);
    const totalStockRem = balances.reduce((s, b) => s + b.stock, 0);
    const totalTanduRem = balances.reduce((s, b) => s + b.tanduFar, 0);
    const totalMadeiraRem = balances.reduce((s, b) => s + b.madeira, 0);

    for (let offset = 2; offset <= 14; offset++) {
      const col = startCol + offset;
      let cached: number | undefined;
      if (offset === 5) cached = totalStockRem;
      else if (offset === 9) cached = totalTanduRem;
      else if (offset === 13) cached = totalMadeiraRem;
      else if (offset === 14) cached = totalStockRem + totalTanduRem + totalMadeiraRem;

      helper.setFormula(
        col,
        totalRow,
        columnSumFormula(col, sumStartRow, sumEndRow),
        cached,
        styles.totalRowNumber,
      );
    }
  }
}

export async function generateControloGeral(input: ControloGeralInput) {
  return new ControloGeralWorkbookBuilder().generate(input);
}
