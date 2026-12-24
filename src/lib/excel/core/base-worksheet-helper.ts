import type ExcelJS from 'exceljs';
import { rangeAddress } from './excel-address';
import { applyCellStyle } from './excel-styles';

/**
 * Reusable worksheet manipulation helpers shared across all document builders.
 */
export class WorksheetHelper {
  constructor(private readonly sheet: ExcelJS.Worksheet) {}

  get raw(): ExcelJS.Worksheet {
    return this.sheet;
  }

  setColumnWidths(widths: Record<number, number>): void {
    for (const [colIndex, width] of Object.entries(widths)) {
      this.sheet.getColumn(Number(colIndex)).width = width;
    }
  }

  mergeAndStyle(
    startCol: number,
    startRow: number,
    endCol: number,
    endRow: number,
    value: ExcelJS.CellValue,
    style: Partial<ExcelJS.Style>,
  ): ExcelJS.Cell {
    const ref = rangeAddress(startCol, startRow, endCol, endRow);
    this.sheet.mergeCells(ref);

    const anchor = this.sheet.getCell(startRow, startCol);
    anchor.value = value;

    for (let r = startRow; r <= endRow; r++) {
      for (let c = startCol; c <= endCol; c++) {
        const cell = this.sheet.getCell(r, c);
        const sideBorder = style.border
          ? {
              top: r === startRow ? style.border.top : undefined,
              bottom: r === endRow ? style.border.bottom : undefined,
              left: c === startCol ? style.border.left : undefined,
              right: c === endCol ? style.border.right : undefined,
            }
          : undefined;
        applyCellStyle(cell, { ...style, border: sideBorder });
      }
    }

    return anchor;
  }

  setCell(
    col: number,
    row: number,
    value: ExcelJS.CellValue,
    style?: Partial<ExcelJS.Style>,
  ): ExcelJS.Cell {
    const cell = this.sheet.getCell(row, col);
    cell.value = value;
    if (style) applyCellStyle(cell, style);
    return cell;
  }

  setFormula(
    col: number,
    row: number,
    formula: string,
    result?: number | string,
    style?: Partial<ExcelJS.Style>,
  ): ExcelJS.Cell {
    const cell = this.sheet.getCell(row, col);
    cell.value = result !== undefined ? { formula, result } : { formula };
    if (style) applyCellStyle(cell, style);
    return cell;
  }

  styleRange(
    startCol: number,
    startRow: number,
    endCol: number,
    endRow: number,
    style: Partial<ExcelJS.Style>,
  ): void {
    for (let r = startRow; r <= endRow; r++) {
      for (let c = startCol; c <= endCol; c++) {
        applyCellStyle(this.sheet.getCell(r, c), style);
      }
    }
  }

  freezeRows(rowCount: number, options?: { showGridLines?: boolean; zoomScale?: number }): void {
    this.sheet.views = [
      {
        state: 'frozen',
        ySplit: rowCount,
        topLeftCell: `A${rowCount + 1}`,
        showGridLines: options?.showGridLines ?? false,
        zoomScale: options?.zoomScale,
      },
    ];
  }

  setViewOptions(options: { showGridLines?: boolean; zoomScale?: number; activeTab?: boolean }): void {
    this.sheet.views = [
      {
        showGridLines: options.showGridLines ?? true,
        zoomScale: options.zoomScale,
        ...(options.activeTab ? { tabSelected: true } : {}),
      },
    ];
  }

  configurePageSetup(config: {
    orientation: 'portrait' | 'landscape';
    paperSize?: number;
    fitToPage?: boolean;
    fitToWidth?: number;
    fitToHeight?: number;
    scale?: number;
    margins?: Partial<ExcelJS.Margins>;
    oddHeader?: string;
  }): void {
    this.sheet.pageSetup = {
      paperSize: config.paperSize ?? 9, // A4
      orientation: config.orientation,
      fitToPage: config.fitToPage ?? false,
      fitToWidth: config.fitToWidth,
      fitToHeight: config.fitToHeight,
      scale: config.scale,
      margins: config.margins
        ? {
            left: config.margins.left ?? 0.7,
            right: config.margins.right ?? 0.7,
            top: config.margins.top ?? 0.75,
            bottom: config.margins.bottom ?? 0.75,
            header: config.margins.header ?? 0.3,
            footer: config.margins.footer ?? 0.3,
          }
        : undefined,
    };

    if (config.oddHeader) {
      this.sheet.headerFooter = {
        oddHeader: config.oddHeader,
      };
    }
  }
}
