import type { DocumentKind, GeneratedExcelResult } from './excel-types';
import {
  ControloGeralWorkbookBuilder,
} from '../documents/controlo-geral/controlo-geral.builder';
import type { ControloGeralInput } from '../documents/controlo-geral/controlo-geral.types';
import {
  GestaoUnidadeWorkbookBuilder,
} from '../documents/gestao-unidade/gestao-unidade.builder';
import type { GestaoUnidadeInput } from '../documents/gestao-unidade/gestao-unidade.types';
import {
  RelatorioMensalWorkbookBuilder,
} from '../documents/relatorio-mensal/relatorio-mensal.builder';
import type { RelatorioMensalInput } from '../documents/relatorio-mensal/relatorio-mensal.types';

export interface DocumentInputMap {
  'controlo-geral': ControloGeralInput;
  'gestao-unidade': GestaoUnidadeInput;
  'relatorio-mensal': RelatorioMensalInput;
}

/**
 * Factory / Registry pattern providing a single unified entry point
 * to generate any Mbaraya Excel workbook by kind.
 */
export class MbarayaDocumentFactory {
  private readonly controloGeralBuilder = new ControloGeralWorkbookBuilder();
  private readonly gestaoUnidadeBuilder = new GestaoUnidadeWorkbookBuilder();
  private readonly relatorioMensalBuilder = new RelatorioMensalWorkbookBuilder();

  async generate<K extends DocumentKind>(
    kind: K,
    input: DocumentInputMap[K],
  ): Promise<GeneratedExcelResult> {
    switch (kind) {
      case 'controlo-geral':
        return this.controloGeralBuilder.generate(input as ControloGeralInput);
      case 'gestao-unidade':
        return this.gestaoUnidadeBuilder.generate(input as GestaoUnidadeInput);
      case 'relatorio-mensal':
        return this.relatorioMensalBuilder.generate(input as RelatorioMensalInput);
      default: {
        const exhaustive: never = kind;
        throw new Error(`Unsupported document kind: ${String(exhaustive)}`);
      }
    }
  }
}

export const mbarayaDocuments = new MbarayaDocumentFactory();
