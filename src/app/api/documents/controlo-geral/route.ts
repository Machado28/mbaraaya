import { z } from 'zod';
import { generateControloGeral } from '@/lib/excel';
import {
  buildBadRequestResponse,
  buildExcelDownloadResponse,
} from '@/lib/http/excel-response';

export const runtime = 'nodejs';

const flowSchema = z.object({
  existing: z.number().int().nullable().optional(),
  inQty: z.number().int().nullable().optional(),
  outQty: z.number().int().nullable().optional(),
});

const movementSchema = z.object({
  modelName: z.string().min(1),
  stock: flowSchema.optional(),
  tanduFar: flowSchema.optional(),
  madeira: flowSchema.optional(),
});

const controloGeralSchema = z.object({
  companyName: z.string().optional(),
  reportTitle: z.string().optional(),
  filename: z.string().optional(),
  sheets: z
    .array(
      z.object({
        name: z.string().min(1),
        zoomScale: z.number().int().min(10).max(400).optional(),
        activeTab: z.boolean().optional(),
        fitLandscape: z.boolean().optional(),
        days: z
          .array(
            z.object({
              date: z.string().min(1),
              carryForwardFromPrevious: z.boolean().optional(),
              motorcycles: z.array(movementSchema).default([]),
              motors: z.array(movementSchema).default([]),
            }),
          )
          .min(1),
      }),
    )
    .min(1),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = controloGeralSchema.safeParse(body);

    if (!parsed.success) {
      return buildBadRequestResponse('Dados inválidos para Controlo Geral.', parsed.error.flatten());
    }

    const result = await generateControloGeral(parsed.data);
    return buildExcelDownloadResponse(result);
  } catch (error) {
    return buildBadRequestResponse(
      error instanceof Error ? error.message : 'Erro ao gerar Controlo Geral.',
    );
  }
}
