import type ExcelJS from 'exceljs';
import { getUnitProfile } from '../../catalog/unit-profiles';
import { BaseWorkbookBuilder } from '../../core/base-workbook-builder';
import { createGestaoUnidadeStyles } from './gestao-unidade.styles';
import type { GestaoUnidadeInput } from './gestao-unidade.types';
import { buildDashboardSheet } from './sheets/dashboard.sheet';
import { buildDespesasSheet } from './sheets/despesas.sheet';
import { buildEstoqueSheet } from './sheets/estoque.sheet';
import { buildInstrucoesSheet } from './sheets/instrucoes.sheet';
import { buildMetasSheet } from './sheets/metas.sheet';
import { buildRelatorioMensalDiretorSheet } from './sheets/relatorio-mensal.sheet';
import { buildVendasSheet } from './sheets/vendas.sheet';
import { buildVendedoresSheet } from './sheets/vendedores.sheet';

/**
 * Generates "MADEIRA DEZEMBRO.xlsx" and "TANDU-FAR DEZEMBRO.xlsx"
 * reusing all 8 sheet builders, driven purely by UnitProfile configuration.
 */
export class GestaoUnidadeWorkbookBuilder extends BaseWorkbookBuilder<GestaoUnidadeInput> {
  readonly documentKind = 'gestao-unidade' as const;

  protected resolveFilename(input: GestaoUnidadeInput): string {
    if (input.filename) {
      return input.filename.endsWith('.xlsx') ? input.filename : `${input.filename}.xlsx`;
    }
    const period = input.monthLabel ? ` ${input.monthLabel.toUpperCase()}` : '';
    return `${input.unit}${period}.xlsx`;
  }

  protected buildSheets(workbook: ExcelJS.Workbook, input: GestaoUnidadeInput): void {
    const unitProfile = getUnitProfile(input.unit);
    const styles = createGestaoUnidadeStyles();

    buildDashboardSheet(workbook, input, styles);
    buildVendasSheet(workbook, input, unitProfile.management, styles);
    buildEstoqueSheet(workbook, input, styles);
    buildMetasSheet(workbook, input, styles);
    buildDespesasSheet(workbook, input, unitProfile.management, styles);
    buildVendedoresSheet(workbook, input, unitProfile.management, styles);
    buildRelatorioMensalDiretorSheet(workbook, input, unitProfile.management, styles);
    buildInstrucoesSheet(workbook, styles);

    workbook.views = [
      {
        x: 0,
        y: 0,
        width: 10000,
        height: 20000,
        firstSheet: 0,
        activeTab: unitProfile.management.activeSheetIndex,
        visibility: 'visible',
      },
    ];
  }
}

export async function generateGestaoUnidade(input: GestaoUnidadeInput) {
  return new GestaoUnidadeWorkbookBuilder().generate(input);
}
