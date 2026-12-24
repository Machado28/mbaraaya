import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import ExcelJS from 'exceljs';
import {
  generateControloGeral,
  generateGestaoUnidade,
  generateRelatorioMensal,
} from '../src/lib/excel';

async function inspectBuffer(buffer: Buffer): Promise<ExcelJS.Workbook> {
  const wb = new ExcelJS.Workbook();
  // Cast needed due to Buffer generic mismatch between Node types & ExcelJS types
  await wb.xlsx.load(buffer as unknown as ArrayBuffer);
  return wb;
}

async function main() {
  const outDir = path.resolve(process.cwd(), 'tmp-generated');
  await fs.mkdir(outDir, { recursive: true });

  // 1. CONTROLO ENTRADAS E SAIDAS GERAL
  const controlo = await generateControloGeral({
    filename: 'CONTROLO ENTRADAS E SAIDAS GERAL DEZEMBRO.xlsx',
    sheets: [
      {
        name: 'Plan4',
        activeTab: true,
        zoomScale: 55,
        fitLandscape: true,
        days: [
          {
            date: '2026-12-01',
            motorcycles: [
              { modelName: 'LK-50', stock: { existing: 2, outQty: 2 }, tanduFar: { existing: 2, inQty: 2 }, madeira: { existing: 1 } },
              { modelName: 'BD-50', stock: { existing: 8, outQty: 8 }, tanduFar: { existing: 2, inQty: 4, outQty: 4 }, madeira: { existing: 4, inQty: 5, outQty: 4 } },
              { modelName: 'TVS STAR 100', stock: { existing: 50, inQty: 35, outQty: 4 }, tanduFar: { existing: 5, inQty: 4, outQty: 6 }, madeira: { existing: 3 } },
            ],
            motors: [
              { modelName: 'MOTOR KW-150', tanduFar: { existing: 2, inQty: 5, outQty: 2 }, madeira: { existing: 1 } },
            ],
          },
          {
            date: '2026-12-02',
            motorcycles: [
              { modelName: 'BD-50', stock: { inQty: 40, outQty: 7 }, tanduFar: { inQty: 1 }, madeira: { inQty: 6, outQty: 6 } },
            ],
            motors: [],
          },
        ],
      },
      {
        name: 'Plan1',
        zoomScale: 70,
        days: [{ date: '2026-12-07', motorcycles: [], motors: [] }],
      },
      {
        name: 'Plan2',
        zoomScale: 70,
        days: [{ date: '2026-12-07', motorcycles: [], motors: [] }],
      },
    ],
  });
  await fs.writeFile(path.join(outDir, controlo.filename), controlo.buffer);
  const controloWb = await inspectBuffer(controlo.buffer);
  assert.deepEqual(controloWb.worksheets.map((s) => s.name), ['Plan4', 'Plan1', 'Plan2']);
  const plan4 = controloWb.getWorksheet('Plan4')!;
  assert.equal((plan4.getCell('F5').value as ExcelJS.CellFormulaValue).formula, 'C5+D5-E5');
  assert.equal((plan4.getCell('O5').value as ExcelJS.CellFormulaValue).formula, 'F5+J5+N5');
  assert.equal((plan4.getCell('S5').value as ExcelJS.CellFormulaValue).formula, 'F5');
  assert.equal((plan4.getCell('C38').value as ExcelJS.CellFormulaValue).formula, 'SUM(C5:C37)');
  assert.equal((plan4.getCell('O55').value as ExcelJS.CellFormulaValue).formula, 'SUM(O45:O54)');
  console.log('✅ Verified CONTROLO ENTRADAS E SAIDAS GERAL DEZEMBRO.xlsx');

  // 2. MADEIRA DEZEMBRO
  const madeira = await generateGestaoUnidade({
    unit: 'MADEIRA',
    monthLabel: 'DEZEMBRO',
    referenceYear: 2026,
    referenceMonth: 12,
    sales: [
      { date: '2026-12-01', customer: 'JOSÉ SANGO ABELBAL', model: 'BALDEX 50', quantity: 1, unitCostKz: 650000, totalSaleKz: 680000, paymentStatus: 'Pago', seller: 'VENDEDOR 1' },
      { date: '2026-12-01', customer: 'NELSON FERNANDO MARTINS', model: 'KEWESEKI SUPER', quantity: 1, unitCostKz: 763000, totalSaleKz: 790000, paymentStatus: 'Pendente', seller: 'VENDEDOR 1', highlightRow: true },
    ],
    expenses: [{ date: '2026-12-01', description: 'GASTOS', amountKz: 5000 }],
    sellers: [{ name: 'VENDEDOR 1', goalUnits: 10 }],
    goals: [{ month: 12, goalUnits: 50, goalRevenueKz: 40000000 }],
  });
  await fs.writeFile(path.join(outDir, madeira.filename), madeira.buffer);
  const madeiraWb = await inspectBuffer(madeira.buffer);
  assert.equal(madeiraWb.worksheets.length, 8);
  assert.equal(madeiraWb.getWorksheet('Despesas')!.getCell('C3').value, 'Valor (Kz)');
  assert.match((madeiraWb.getWorksheet('Relatório Mensal')!.getCell('E15').value as ExcelJS.CellFormulaValue).formula, /Despesas!C:C/);
  assert.equal((madeiraWb.getWorksheet('Vendas')!.getCell('G4').value as ExcelJS.CellFormulaValue).formula, 'IF(F4="","",F4-(D4*E4))');
  console.log('✅ Verified MADEIRA DEZEMBRO.xlsx');

  // 3. TANDU-FAR DEZEMBRO
  const tandu = await generateGestaoUnidade({
    unit: 'TANDU-FAR',
    monthLabel: 'DEZEMBRO',
    referenceYear: 2026,
    referenceMonth: 12,
    sales: [
      { date: '2026-12-01', customer: 'LUIS HILARIO', model: 'KW 50B', quantity: 1, unitCostKz: 755000, totalSaleKz: 780000, seller: 'JÚLIA' },
      { date: '2026-12-01', customer: 'SEBASTIÃO PAULO CANZALA', model: 'APOLLO 50', quantity: 1, unitCostKz: 650000, totalSaleKz: 695000, seller: 'TINILSON', highlightRow: true },
    ],
    expenses: [{ date: '2026-12-01', category: 'Operacional', description: 'Combustível', amountKz: 12000 }],
    sellers: [{ name: 'JÚLIA', goalUnits: 20 }, { name: 'TINILSON', goalUnits: 15 }],
    goals: [{ month: 12, goalUnits: 750, goalRevenueKz: 0 }],
  });
  await fs.writeFile(path.join(outDir, tandu.filename), tandu.buffer);
  const tanduWb = await inspectBuffer(tandu.buffer);
  assert.equal(tanduWb.getWorksheet('Despesas')!.getCell('D3').value, 'Valor (Kz)');
  assert.match((tanduWb.getWorksheet('Relatório Mensal')!.getCell('E15').value as ExcelJS.CellFormulaValue).formula, /Despesas!D:D/);
  assert.equal((tanduWb.getWorksheet('Dashboard')!.getCell('B4').value as ExcelJS.CellFormulaValue).result, 750);
  console.log('✅ Verified TANDU-FAR DEZEMBRO.xlsx');

  // 4. RELATÓRIO MENSAL MADEIRA
  const relMadeira = await generateRelatorioMensal({
    unit: 'MADEIRA',
    periodLabel: 'AGOSTO/2026',
    weeks: [
      {
        days: [
          { day: 1, motorcyclesSold: 5, motorsSold: 1, revenue: 5745000, profit: 179000, expenses: 10000 },
          { day: 2, motorcyclesSold: 5, revenue: 3905000, profit: 125000, expenses: 12500 },
        ],
      },
    ],
  });
  await fs.writeFile(path.join(outDir, relMadeira.filename), relMadeira.buffer);
  const rmWb = await inspectBuffer(relMadeira.buffer);
  const rmSheet = rmWb.getWorksheet('Plan1')!;
  assert.equal(rmSheet.getCell('B1').value, 'PRODUTOS VENDIDO');
  assert.equal((rmSheet.getCell('G3').value as ExcelJS.CellFormulaValue).formula, 'E3-F3');
  assert.equal((rmSheet.getCell('G3').value as ExcelJS.CellFormulaValue).result, 169000);
  assert.equal((rmSheet.getCell('B10').value as ExcelJS.CellFormulaValue).formula, 'SUM(B3:B9)');
  assert.equal((rmSheet.getCell('G46').value as ExcelJS.CellFormulaValue).formula, 'G10+G19+G28+G37+G43');
  assert.match(rmSheet.headerFooter.oddHeader ?? '', /UNIDADE: &UMADEIRA/);
  console.log('✅ Verified RELATÓRIO MENSAL MADEIRA.xlsx');

  // 5. RELATÓRIO MENSAL TANDU-FAR
  const relTandu = await generateRelatorioMensal({
    unit: 'TANDU-FAR',
    periodLabel: 'AGOSTO/2026',
    weeks: [
      {
        days: [
          { day: 25, motorcyclesSold: 23, motorsSold: 1, revenue: 20515000, profit: 335000, expenses: 16000 },
        ],
      },
    ],
  });
  await fs.writeFile(path.join(outDir, relTandu.filename), relTandu.buffer);
  const rtWb = await inspectBuffer(relTandu.buffer);
  assert.match(rtWb.getWorksheet('Plan1')!.headerFooter.oddHeader ?? '', /UNIDADE: &UTANDU-FAR/);
  console.log('✅ Verified RELATÓRIO MENSAL TANDU-FAR.xlsx');

  console.log(`\n🎉 All 5 Excel document generators verified and written to ${outDir}`);
}

main().catch((err) => {
  console.error('❌ Verification failed:', err);
  process.exit(1);
});
