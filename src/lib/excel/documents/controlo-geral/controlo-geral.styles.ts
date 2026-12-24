import type ExcelJS from 'exceljs';
import { applyExcelTint, OFFICE_THEME_2013 } from '../../core/excel-color';
import { EXCEL_NUM_FMTS } from '../../core/excel-formats';
import {
  allThinBorders,
  bottomThinBorder,
  createAlignment,
  createFont,
  solidFill,
} from '../../core/excel-styles';

/**
 * Exact resolved Office 2013+ theme fills extracted from:
 * assets/docs/CONTROLO ENTRADAS E SAIDAS GERAL DEZEMBRO.xlsx
 */
export const CONTROLO_COLORS = {
  bannerBlue: applyExcelTint(OFFICE_THEME_2013.accent1, 0.4), // #9BC2E6
  stockMotoGray: applyExcelTint(OFFICE_THEME_2013.lt1, -0.25), // #BFBFBF
  stockMotorGray: applyExcelTint(OFFICE_THEME_2013.lt2, -0.25), // #AEABAB (approx)
  tanduYellow: applyExcelTint(OFFICE_THEME_2013.accent4, 0.4), // #FFD966
  madeiraMotoGold: applyExcelTint(OFFICE_THEME_2013.accent4, -0.25), // #BF9000
  madeiraMotorGreen: applyExcelTint(OFFICE_THEME_2013.accent6, -0.25), // #548235
  restanteBlue: applyExcelTint(OFFICE_THEME_2013.accent5, 0.4), // #8EA9DB
  motorTotalSoftYellow: applyExcelTint(OFFICE_THEME_2013.accent4, 0.6), // #FFE699
} as const;

export interface ControloGeralStyleSet {
  companyBanner: Partial<ExcelJS.Style>;
  titleBanner: Partial<ExcelJS.Style>;
  dateBadge: Partial<ExcelJS.Style>;
  groupStockMoto: Partial<ExcelJS.Style>;
  groupTandu: Partial<ExcelJS.Style>;
  groupMadeiraMoto: Partial<ExcelJS.Style>;
  groupStockMotor: Partial<ExcelJS.Style>;
  groupMadeiraMotor: Partial<ExcelJS.Style>;
  separatorRow: Partial<ExcelJS.Style>;
  subHeader: Partial<ExcelJS.Style>;
  subHeaderRestante: Partial<ExcelJS.Style>;
  subHeaderTotal: Partial<ExcelJS.Style>;
  dataNumber: Partial<ExcelJS.Style>;
  dataModelName: Partial<ExcelJS.Style>;
  dataRemaining: Partial<ExcelJS.Style>;
  dataTotalMoto: Partial<ExcelJS.Style>;
  dataTotalMotor: Partial<ExcelJS.Style>;
  totalRowLabel: Partial<ExcelJS.Style>;
  totalRowNumber: Partial<ExcelJS.Style>;
}

export function createControloGeralStyles(): ControloGeralStyleSet {
  const thinBox = allThinBorders();
  const center = createAlignment({ horizontal: 'center' });
  const centerWrap = createAlignment({ horizontal: 'center', wrapText: true });

  const boldBlack = createFont({ name: 'Arial Black', size: 11, bold: true });
  const regularBlack = createFont({ name: 'Arial Black', size: 11, bold: false });

  return {
    companyBanner: {
      font: boldBlack,
      fill: solidFill(CONTROLO_COLORS.bannerBlue),
      alignment: center,
    },
    titleBanner: {
      font: boldBlack,
      fill: solidFill(CONTROLO_COLORS.bannerBlue),
      border: bottomThinBorder(),
      alignment: center,
    },
    dateBadge: {
      font: boldBlack,
      fill: solidFill(CONTROLO_COLORS.bannerBlue),
      border: thinBox,
      numFmt: EXCEL_NUM_FMTS.DATE_SHORT,
      alignment: center,
    },
    groupStockMoto: {
      font: boldBlack,
      fill: solidFill(CONTROLO_COLORS.stockMotoGray),
      border: thinBox,
      alignment: center,
    },
    groupTandu: {
      font: boldBlack,
      fill: solidFill(CONTROLO_COLORS.tanduYellow),
      border: thinBox,
      alignment: center,
    },
    groupMadeiraMoto: {
      font: boldBlack,
      fill: solidFill(CONTROLO_COLORS.madeiraMotoGold),
      border: thinBox,
      alignment: centerWrap,
    },
    groupStockMotor: {
      font: boldBlack,
      fill: solidFill(CONTROLO_COLORS.stockMotorGray),
      border: thinBox,
      alignment: center,
    },
    groupMadeiraMotor: {
      font: boldBlack,
      fill: solidFill(CONTROLO_COLORS.madeiraMotorGreen),
      border: thinBox,
      alignment: center,
    },
    separatorRow: {
      font: regularBlack,
      border: thinBox,
      alignment: center,
    },
    subHeader: {
      font: boldBlack,
      border: thinBox,
      alignment: center,
    },
    subHeaderRestante: {
      font: boldBlack,
      fill: solidFill(CONTROLO_COLORS.restanteBlue),
      border: thinBox,
      alignment: center,
    },
    subHeaderTotal: {
      font: boldBlack,
      fill: solidFill(CONTROLO_COLORS.tanduYellow),
      border: thinBox,
      alignment: center,
    },
    dataNumber: {
      font: regularBlack,
      border: thinBox,
      alignment: center,
    },
    dataModelName: {
      font: boldBlack,
      border: thinBox,
      alignment: center,
    },
    dataRemaining: {
      font: regularBlack,
      fill: solidFill(CONTROLO_COLORS.restanteBlue),
      border: thinBox,
      alignment: center,
    },
    dataTotalMoto: {
      font: regularBlack,
      fill: solidFill(CONTROLO_COLORS.tanduYellow),
      border: thinBox,
      alignment: center,
    },
    dataTotalMotor: {
      font: regularBlack,
      fill: solidFill(CONTROLO_COLORS.motorTotalSoftYellow),
      border: thinBox,
      alignment: center,
    },
    totalRowLabel: {
      font: boldBlack,
      fill: solidFill(CONTROLO_COLORS.tanduYellow),
      border: thinBox,
      alignment: center,
    },
    totalRowNumber: {
      font: regularBlack,
      fill: solidFill(CONTROLO_COLORS.tanduYellow),
      border: thinBox,
      alignment: center,
    },
  };
}
