import ExcelJS from 'exceljs';
import {
  type DocumentKind,
  type GeneratedExcelResult,
  XLSX_MIME_TYPE,
} from './excel-types';

/**
 * Abstract Template Method base class for all Mbaraya Excel document builders.
 * Handles workbook instantiation, metadata, calculation properties, and buffer serialization.
 */
export abstract class BaseWorkbookBuilder<TInput> {
  abstract readonly documentKind: DocumentKind;

  protected abstract resolveFilename(input: TInput): string;
  protected abstract buildSheets(workbook: ExcelJS.Workbook, input: TInput): void;

  protected createWorkbook(): ExcelJS.Workbook {
    const workbook = new ExcelJS.Workbook();
    workbook.creator = 'Mbaraya Comércio e Serviços, LDA';
    workbook.lastModifiedBy = 'Mbaraya System';
    workbook.created = new Date();
    workbook.modified = new Date();
    workbook.calcProperties.fullCalcOnLoad = true;
    return workbook;
  }

  async buildWorkbook(input: TInput): Promise<ExcelJS.Workbook> {
    const workbook = this.createWorkbook();
    this.buildSheets(workbook, input);
    return workbook;
  }

  async generate(input: TInput): Promise<GeneratedExcelResult> {
    const workbook = await this.buildWorkbook(input);
    const arrayBuffer = await workbook.xlsx.writeBuffer();
    const buffer = Buffer.from(arrayBuffer);

    return {
      buffer,
      filename: this.resolveFilename(input),
      mimeType: XLSX_MIME_TYPE,
      documentKind: this.documentKind,
    };
  }
}
