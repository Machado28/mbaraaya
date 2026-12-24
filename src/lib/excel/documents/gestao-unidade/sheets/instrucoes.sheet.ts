import type ExcelJS from 'exceljs';
import { WorksheetHelper } from '../../../core/base-worksheet-helper';
import type { GestaoUnidadeStyleSet } from '../gestao-unidade.styles';

const INSTRUCTIONS = [
  '1. Vendas: registe cada venda. Informe o modelo, quantidade, custo unitário, pagamento e vendedor.',
  '2. Estoque: registe cada motociclo/chassis recebido e altere o Estado quando for vendido.',
  '3. Metas: defina a meta mensal de motas e faturamento.',
  '4. Vendedores: coloque os nomes e metas de cada vendedor.',
  '5. Despesas: registe despesas operacionais para acompanhar o resultado.',
  '6. Dashboard: consulte os principais indicadores do Diretor.',
  'Nota: as fórmulas usam o ano atual do computador e atualizam automaticamente conforme as vendas forem lançadas.',
] as const;

export function buildInstrucoesSheet(
  workbook: ExcelJS.Workbook,
  styles: GestaoUnidadeStyleSet,
): void {
  const sheet = workbook.addWorksheet('Instruções', {
    properties: { defaultRowHeight: 15 },
  });
  const helper = new WorksheetHelper(sheet);

  helper.setColumnWidths({ 1: 30, 2: 22, 3: 22, 4: 22, 5: 22 });
  helper.freezeRows(2, { showGridLines: false });
  helper.configurePageSetup({
    orientation: 'portrait',
    paperSize: 9,
    margins: { left: 0.75, right: 0.75, top: 1, bottom: 1, header: 0.5, footer: 0.5 },
  });

  sheet.getRow(1).height = 23.25;
  helper.mergeAndStyle(1, 1, 5, 1, 'COMO USAR A PLANILHA MBARAYA', styles.titleBannerLeft);

  INSTRUCTIONS.forEach((text, index) => {
    const row = 3 + index;
    sheet.getRow(row).height = 32.1;
    helper.mergeAndStyle(1, row, 5, row, text, styles.guideRow);
  });
}
