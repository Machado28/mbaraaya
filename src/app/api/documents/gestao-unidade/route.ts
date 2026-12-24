import { z } from 'zod';
import { generateGestaoUnidade } from '@/lib/excel';
import {
  buildBadRequestResponse,
  buildExcelDownloadResponse,
} from '@/lib/http/excel-response';

export const runtime = 'nodejs';

const gestaoUnidadeSchema = z.object({
  unit: z.enum(['MADEIRA', 'TANDU-FAR']),
  monthLabel: z.string().optional(),
  referenceYear: z.number().int().min(2000).max(2100).optional(),
  referenceMonth: z.number().int().min(1).max(12).optional(),
  salesFormulaRowCount: z.number().int().min(1).max(5000).optional(),
  sellerFormulaRowCount: z.number().int().min(1).max(500).optional(),
  filename: z.string().optional(),
  sales: z.array(
    z.object({
      date: z.string().min(1),
      customer: z.string().min(1),
      model: z.string().min(1),
      quantity: z.number().int().positive(),
      unitCostKz: z.number().nonnegative(),
      totalSaleKz: z.number().nonnegative(),
      paymentStatus: z.enum(['Pago', 'Pendente', 'Parcial']).nullable().optional(),
      seller: z.string().nullable().optional(),
      notes: z.string().nullable().optional(),
      highlightRow: z.boolean().optional(),
    }),
  ),
  inventory: z
    .array(
      z.object({
        model: z.string().min(1),
        chassis: z.string().min(1),
        entryDate: z.string().min(1),
        supplier: z.string().nullable().optional(),
        unitCostKz: z.number().nonnegative(),
        salePriceKz: z.number().nonnegative(),
        status: z.enum(['Disponível', 'Vendido', 'Reservado', 'Em oficina']),
        notes: z.string().nullable().optional(),
      }),
    )
    .optional(),
  goals: z
    .array(
      z.object({
        month: z.number().int().min(1).max(12),
        goalUnits: z.number().int().nonnegative().nullable().optional(),
        goalRevenueKz: z.number().nonnegative().nullable().optional(),
      }),
    )
    .optional(),
  expenses: z
    .array(
      z.object({
        date: z.string().min(1),
        category: z.string().nullable().optional(),
        description: z.string().min(1),
        amountKz: z.number().nonnegative(),
        responsible: z.string().nullable().optional(),
        notes: z.string().nullable().optional(),
      }),
    )
    .optional(),
  sellers: z
    .array(
      z.object({
        name: z.string().min(1),
        goalUnits: z.number().int().nonnegative().nullable().optional(),
      }),
    )
    .optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = gestaoUnidadeSchema.safeParse(body);

    if (!parsed.success) {
      return buildBadRequestResponse('Dados inválidos para Gestão da Unidade.', parsed.error.flatten());
    }

    const result = await generateGestaoUnidade(parsed.data);
    return buildExcelDownloadResponse(result);
  } catch (error) {
    return buildBadRequestResponse(
      error instanceof Error ? error.message : 'Erro ao gerar planilha da unidade.',
    );
  }
}
