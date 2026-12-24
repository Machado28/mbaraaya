import type ExcelJS from 'exceljs';
import { EXCEL_NUM_FMTS } from '../../core/excel-formats';
import {
  bottomThinBorder,
  createAlignment,
  createFont,
  solidFill,
} from '../../core/excel-styles';

/**
 * Exact corporate Navy palette extracted from MADEIRA DEZEMBRO.xlsx & TANDU-FAR DEZEMBRO.xlsx.
 */
export const GESTAO_COLORS = {
  navyHeader: 'FF1F4E78',
  borderIceBlue: 'FFD9E1F2',
  labelGray: 'FFF2F2F2',
  highlightYellow: 'FFFFFF00',
  white: 'FFFFFFFF',
  conditionalGreen: 'FFE2F0D9',
  conditionalPeach: 'FFFCE4D6',
} as const;

export interface GestaoUnidadeStyleSet {
  titleBanner: Partial<ExcelJS.Style>;
  titleBannerLeft: Partial<ExcelJS.Style>;
  subtitleBanner: Partial<ExcelJS.Style>;
  compactBanner: Partial<ExcelJS.Style>;
  headerCell: Partial<ExcelJS.Style>;
  headerCellCompact: Partial<ExcelJS.Style>;
  headerCellCompactLeft: Partial<ExcelJS.Style>;
  headerCell10: Partial<ExcelJS.Style>;
  dashboardLabel: Partial<ExcelJS.Style>;
  dashboardValueInt: Partial<ExcelJS.Style>;
  dashboardValueKz: Partial<ExcelJS.Style>;
  dashboardValuePct: Partial<ExcelJS.Style>;
  instructionTag: Partial<ExcelJS.Style>;
  instructionText: Partial<ExcelJS.Style>;
  guideRow: Partial<ExcelJS.Style>;
  bodyCenter: Partial<ExcelJS.Style>;
  bodyKz: Partial<ExcelJS.Style>;
  bodyPct: Partial<ExcelJS.Style>;
  bodyDate: Partial<ExcelJS.Style>;
  saleDate: Partial<ExcelJS.Style>;
  saleTextLeft: Partial<ExcelJS.Style>;
  saleCenter: Partial<ExcelJS.Style>;
  saleKz: Partial<ExcelJS.Style>;
  saleDateYellow: Partial<ExcelJS.Style>;
  saleTextLeftYellow: Partial<ExcelJS.Style>;
  saleCenterYellow: Partial<ExcelJS.Style>;
  saleKzYellow: Partial<ExcelJS.Style>;
}

export function createGestaoUnidadeStyles(): GestaoUnidadeStyleSet {
  const navyFill = solidFill(GESTAO_COLORS.navyHeader);
  const iceBorder = bottomThinBorder(GESTAO_COLORS.borderIceBlue);
  const whiteFill = solidFill(GESTAO_COLORS.white);
  const yellowFill = solidFill(GESTAO_COLORS.highlightYellow);
  const grayFill = solidFill(GESTAO_COLORS.labelGray);

  const centerMid = createAlignment({ horizontal: 'center', vertical: 'middle' });
  const leftMid = createAlignment({ horizontal: 'left', vertical: 'middle' });
  const center = createAlignment({ horizontal: 'center' });
  const left = createAlignment({ horizontal: 'left' });

  return {
    titleBanner: {
      font: createFont({ size: 18, bold: true, colorArgb: 'FFFFFFFF' }),
      fill: navyFill,
      alignment: centerMid,
    },
    titleBannerLeft: {
      font: createFont({ size: 18, bold: true, colorArgb: 'FFFFFFFF' }),
      fill: navyFill,
      alignment: createAlignment({ vertical: 'middle' }),
    },
    subtitleBanner: {
      font: createFont({ size: 11, bold: true, colorArgb: 'FFFFFFFF' }),
      fill: navyFill,
      alignment: centerMid,
    },
    compactBanner: {
      font: createFont({ size: 9, bold: true, colorArgb: 'FFFFFFFF' }),
      fill: navyFill,
      alignment: centerMid,
    },
    headerCell: {
      font: createFont({ size: 11, bold: true, colorArgb: 'FFFFFFFF' }),
      fill: navyFill,
      border: iceBorder,
      alignment: centerMid,
    },
    headerCellCompact: {
      font: createFont({ size: 9, bold: true, colorArgb: 'FFFFFFFF' }),
      fill: navyFill,
      border: iceBorder,
      alignment: centerMid,
    },
    headerCellCompactLeft: {
      font: createFont({ size: 9, bold: true, colorArgb: 'FFFFFFFF' }),
      fill: navyFill,
      border: iceBorder,
      alignment: leftMid,
    },
    headerCell10: {
      font: createFont({ size: 10, bold: true, colorArgb: 'FFFFFFFF' }),
      fill: navyFill,
      border: iceBorder,
      alignment: centerMid,
    },
    dashboardLabel: {
      font: createFont({ size: 11 }),
      fill: grayFill,
      alignment: centerMid,
    },
    dashboardValueInt: {
      font: createFont({ size: 11, bold: true }),
      alignment: centerMid,
    },
    dashboardValueKz: {
      font: createFont({ size: 11, bold: true }),
      numFmt: EXCEL_NUM_FMTS.KWANZA,
      alignment: centerMid,
    },
    dashboardValuePct: {
      font: createFont({ size: 11, bold: true }),
      numFmt: EXCEL_NUM_FMTS.PERCENT_1,
      alignment: centerMid,
    },
    instructionTag: {
      font: createFont({ size: 11, bold: true, colorArgb: 'FF1F4E78' }),
      alignment: centerMid,
    },
    instructionText: {
      font: createFont({ size: 11 }),
      alignment: centerMid,
    },
    guideRow: {
      font: createFont({ size: 11 }),
      alignment: createAlignment({ vertical: 'middle' }),
    },
    bodyCenter: {
      font: createFont({ size: 11 }),
      alignment: centerMid,
    },
    bodyKz: {
      font: createFont({ size: 11 }),
      numFmt: EXCEL_NUM_FMTS.KWANZA,
      alignment: centerMid,
    },
    bodyPct: {
      font: createFont({ size: 11 }),
      numFmt: EXCEL_NUM_FMTS.PERCENT_1,
      alignment: centerMid,
    },
    bodyDate: {
      font: createFont({ size: 11 }),
      numFmt: EXCEL_NUM_FMTS.DATE_SHORT,
      alignment: center,
    },
    saleDate: {
      font: createFont({ size: 9 }),
      fill: whiteFill,
      numFmt: EXCEL_NUM_FMTS.DATE_SHORT,
      alignment: center,
    },
    saleTextLeft: {
      font: createFont({ size: 9 }),
      fill: whiteFill,
      alignment: leftMid,
    },
    saleCenter: {
      font: createFont({ size: 9 }),
      fill: whiteFill,
      alignment: center,
    },
    saleKz: {
      font: createFont({ size: 9 }),
      fill: whiteFill,
      numFmt: EXCEL_NUM_FMTS.KWANZA,
      alignment: centerMid,
    },
    saleDateYellow: {
      font: createFont({ size: 9 }),
      fill: yellowFill,
      numFmt: EXCEL_NUM_FMTS.DATE_SHORT,
      alignment: center,
    },
    saleTextLeftYellow: {
      font: createFont({ size: 9 }),
      fill: yellowFill,
      alignment: leftMid,
    },
    saleCenterYellow: {
      font: createFont({ size: 9 }),
      fill: yellowFill,
      alignment: center,
    },
    saleKzYellow: {
      font: createFont({ size: 9 }),
      fill: yellowFill,
      numFmt: EXCEL_NUM_FMTS.KWANZA,
      alignment: centerMid,
    },
  };
}
