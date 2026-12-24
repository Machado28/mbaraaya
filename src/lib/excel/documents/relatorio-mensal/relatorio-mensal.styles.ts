import type ExcelJS from 'exceljs';
import type { MonthlyReportVisualProfile } from '../../catalog/unit-profiles';
import { EXCEL_NUM_FMTS } from '../../core/excel-formats';
import {
  allThinBorders,
  createAlignment,
  createFont,
  solidFill,
} from '../../core/excel-styles';

export interface RelatorioMensalStyleSet {
  titleBanner: Partial<ExcelJS.Style>;
  tableHeader: Partial<ExcelJS.Style>;
  dayCell: Partial<ExcelJS.Style>;
  qtyCell: Partial<ExcelJS.Style>;
  moneyLeftCell: Partial<ExcelJS.Style>;
  moneyCell: Partial<ExcelJS.Style>;
  subtotalLabel: Partial<ExcelJS.Style>;
  subtotalQty: Partial<ExcelJS.Style>;
  subtotalMoney: Partial<ExcelJS.Style>;
  subtotalRemaining: Partial<ExcelJS.Style>;
  grandLabel: Partial<ExcelJS.Style>;
  grandQty: Partial<ExcelJS.Style>;
  grandMoney: Partial<ExcelJS.Style>;
}

export function createRelatorioMensalStyles(
  profile: MonthlyReportVisualProfile,
): RelatorioMensalStyleSet {
  const border = allThinBorders();
  const calibri11 = createFont({ name: 'Calibri', size: 11 });
  const calibri11Bold = createFont({ name: 'Calibri', size: 11, bold: true });
  const calibri12Bold = createFont({ name: 'Calibri', size: 12, bold: true });

  const headerFill = solidFill(profile.headerFillArgb);
  const subtotalFill = solidFill(profile.subtotalFillArgb);
  const grandFill = solidFill(profile.grandTotalFillArgb);

  return {
    titleBanner: {
      font: calibri11Bold,
      fill: subtotalFill,
      alignment: createAlignment({ horizontal: 'center' }),
    },
    tableHeader: {
      font: calibri11Bold,
      fill: headerFill,
      alignment: createAlignment({ horizontal: 'center' }),
    },
    dayCell: {
      font: calibri11,
      fill: headerFill,
      border,
      alignment: createAlignment({ horizontal: 'center' }),
    },
    qtyCell: {
      font: calibri11,
      border,
      alignment: createAlignment({ horizontal: 'center' }),
    },
    moneyLeftCell: {
      font: calibri11,
      border,
      numFmt: EXCEL_NUM_FMTS.ACCOUNTING_EUR_ORIGINAL,
      alignment: createAlignment({ horizontal: 'left' }),
    },
    moneyCell: {
      font: calibri11,
      border,
      numFmt: EXCEL_NUM_FMTS.ACCOUNTING_EUR_ORIGINAL,
    },
    subtotalLabel: {
      font: calibri11Bold,
      fill: subtotalFill,
      alignment: createAlignment({ horizontal: 'center' }),
    },
    subtotalQty: {
      font: calibri11Bold,
      fill: subtotalFill,
      alignment: createAlignment({ horizontal: 'right' }),
    },
    subtotalMoney: {
      font: calibri11Bold,
      fill: subtotalFill,
      numFmt: EXCEL_NUM_FMTS.ACCOUNTING_EUR_ORIGINAL,
    },
    subtotalRemaining: {
      font: calibri11Bold,
      fill: subtotalFill,
      border,
      numFmt: EXCEL_NUM_FMTS.ACCOUNTING_EUR_ORIGINAL,
    },
    grandLabel: {
      font: calibri12Bold,
      fill: grandFill,
    },
    grandQty: {
      font: calibri12Bold,
      fill: grandFill,
      alignment: createAlignment({ horizontal: 'center' }),
    },
    grandMoney: {
      font: calibri12Bold,
      fill: grandFill,
      numFmt: EXCEL_NUM_FMTS.ACCOUNTING_EUR_ORIGINAL,
    },
  };
}
