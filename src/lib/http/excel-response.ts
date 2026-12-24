import { NextResponse } from 'next/server';
import type { GeneratedExcelResult } from '@/lib/excel';

export function buildExcelDownloadResponse(result: GeneratedExcelResult): NextResponse {
  const encodedFilename = encodeURIComponent(result.filename);

  return new NextResponse(new Uint8Array(result.buffer), {
    status: 200,
    headers: {
      'Content-Type': result.mimeType,
      'Content-Disposition': `attachment; filename="document.xlsx"; filename*=UTF-8''${encodedFilename}`,
      'Content-Length': String(result.buffer.byteLength),
      'Cache-Control': 'no-store',
    },
  });
}

export function buildBadRequestResponse(message: string, details?: unknown): NextResponse {
  return NextResponse.json({ error: message, details }, { status: 400 });
}
