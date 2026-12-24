import { prisma } from '../prisma';

export async function listUnits() {
  return prisma.unit.findMany({
    select: {
      id: true,
      code: true,
      name: true,
      isSalesUnit: true,
    },
    orderBy: [{ isSalesUnit: 'asc' }, { name: 'asc' }],
  });
}

export async function listProductModels(category?: 'MOTORIZADA' | 'MOTOR') {
  return prisma.productModel.findMany({
    where: {
      active: true,
      ...(category ? { category } : {}),
    },
    select: {
      id: true,
      code: true,
      name: true,
      category: true,
      displayOrder: true,
      unitNumber: true,
    },
    orderBy: [{ category: 'desc' }, { displayOrder: 'asc' }],
  });
}
