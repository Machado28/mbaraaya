import type ExcelJS from 'exceljs';
import { argb } from './excel-color';

export const THIN_BLACK_BORDER: Partial<ExcelJS.Border> = {
  style: 'thin',
  color: { argb: argb('000000') },
};

export function solidFill(colorArgb: string): ExcelJS.Fill {
  return {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: argb(colorArgb) },
  };
}

export function allThinBorders(colorArgb = '000000'): Partial<ExcelJS.Borders> {
  const side: Partial<ExcelJS.Border> = { style: 'thin', color: { argb: argb(colorArgb) } };
  return { top: side, left: side, bottom: side, right: side };
}

export function horizontalBoxBorders(
  position: 'left' | 'middle' | 'right',
  colorArgb = '000000',
): Partial<ExcelJS.Borders> {
  const side: Partial<ExcelJS.Border> = { style: 'thin', color: { argb: argb(colorArgb) } };
  return {
    top: side,
    bottom: side,
    left: position === 'left' ? side : undefined,
    right: position === 'right' ? side : undefined,
  };
}

export function bottomThinBorder(colorArgb = '000000'): Partial<ExcelJS.Borders> {
  return { bottom: { style: 'thin', color: { argb: argb(colorArgb) } } };
}

export function createFont(options: {
  name?: string;
  size?: number;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  colorArgb?: string;
}): Partial<ExcelJS.Font> {
  return {
    name: options.name ?? 'Calibri',
    size: options.size ?? 11,
    bold: options.bold ?? false,
    italic: options.italic ?? false,
    underline: options.underline ?? false,
    color: { argb: argb(options.colorArgb ?? '000000') },
  };
}

export function createAlignment(options: {
  horizontal?: ExcelJS.Alignment['horizontal'];
  vertical?: ExcelJS.Alignment['vertical'];
  wrapText?: boolean;
}): Partial<ExcelJS.Alignment> {
  return {
    horizontal: options.horizontal,
    vertical: options.vertical,
    wrapText: options.wrapText ?? false,
  };
}

export function applyCellStyle(
  cell: ExcelJS.Cell,
  style: Partial<ExcelJS.Style>,
): void {
  if (style.font) cell.font = { ...style.font };
  if (style.fill) cell.fill = style.fill;
  if (style.border) cell.border = { ...style.border };
  if (style.alignment) cell.alignment = { ...style.alignment };
  if (style.numFmt) cell.numFmt = style.numFmt;
}
