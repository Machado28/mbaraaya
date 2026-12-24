import 'dotenv/config';
import { getDbPool, prisma } from '../src/lib/db';
import {
  DEFAULT_MOTOR_MODELS,
  DEFAULT_MOTORCYCLE_MODELS,
} from '../src/lib/excel/catalog/models.catalog';

function toCode(name: string): string {
  return name
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
}

async function main() {
  try {
    await prisma.$transaction(async (tx) => {
      const units = [
        { code: 'STOCK', name: 'Stock Central', isSalesUnit: false },
        { code: 'TANDU-FAR', name: 'Tandu-Far', isSalesUnit: true },
        { code: 'MADEIRA', name: 'Madeira', isSalesUnit: true },
      ];

      for (const u of units) {
        await tx.unit.upsert({
          where: { code: u.code },
          create: u,
          update: { name: u.name, isSalesUnit: u.isSalesUnit },
        });
      }

      for (let i = 0; i < DEFAULT_MOTORCYCLE_MODELS.length; i++) {
        const m = DEFAULT_MOTORCYCLE_MODELS[i];
        const code = toCode(m.name);
        await tx.productModel.upsert({
          where: { code },
          create: {
            code,
            name: m.name,
            category: 'MOTORIZADA',
            displayOrder: i + 1,
            unitNumber: m.displayNumber,
          },
          update: {
            name: m.name,
            displayOrder: i + 1,
            unitNumber: m.displayNumber,
          },
        });
      }

      for (let i = 0; i < DEFAULT_MOTOR_MODELS.length; i++) {
        const m = DEFAULT_MOTOR_MODELS[i];
        const code = toCode(m.name);
        await tx.productModel.upsert({
          where: { code },
          create: {
            code,
            name: m.name,
            category: 'MOTOR',
            displayOrder: i + 1,
            unitNumber: m.displayNumber,
          },
          update: {
            name: m.name,
            displayOrder: i + 1,
            unitNumber: m.displayNumber,
          },
        });
      }
    });

    const [unitCount, modelCount] = await Promise.all([
      prisma.unit.count(),
      prisma.productModel.count(),
    ]);

    console.log(
      `✅ Prisma seed completed: ${unitCount} units and ${modelCount} product models in "mbaraya".`,
    );
  } finally {
    await prisma.$disconnect();
    await getDbPool().end();
  }
}

main().catch((err) => {
  console.error('❌ Failed to seed database with Prisma:', err);
  process.exit(1);
});
