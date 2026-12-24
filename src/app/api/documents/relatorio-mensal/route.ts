import { z } from 'zod';
import { generateRelatorioMensal } from '@/lib/excel';
import {
  buildBadRequestResponse,
  buildExcelDownloadResponse,
} from '@/lib/http/excel-response';

export const runtime = 'nodejs';

const relatorioMensalSchema = z.object({
  unit: z.enum(['MADEIRA', 'TANDU-FAR']),
  periodLabel: z.string().min(1),
  filename: z.string().optional(),
  weeks: z
    .array(
      z.object({
        days: z.array(
          z.object({
            day: z.number().int().min(1).max(31),
            motorcyclesSold: z.number().int().nonnegative().nullable().optional(),
            motorsSold: z.number().int().nonnegative().nullable().optional(),
            revenue: z.number().nullable().optional(),
            profit: z.number().nullable().optional(),
            expenses: z.number().nullable().optional(),
          }),
        ),
      }),
    )
    .max(5),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = relatorioMensalSchema.safeParse(body);

    if (!parsed.success) {
      return buildBadRequestResponse('Dados inválidos para Relatório Mensal.', parsed.error.flatten());
    }

    const result = await generateRelatorioMensal(parsed.data);
    return buildExcelDownloadResponse(result);
  } catch (error) {
    return buildBadRequestResponse(
      error instanceof Error ? error.message : 'Erro ao gerar Relatório Mensal.',
    );
  }
}
