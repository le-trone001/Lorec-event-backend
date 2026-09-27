import { prisma } from '../../db/client';

interface CreerMaintenanceInput {
  materielId: string;
  dateReparation: string;
  cout: number;
  notes?: string;
  reparePar: string;
}

export async function creerMaintenance(data: CreerMaintenanceInput) {
  const branche = await prisma.branch.findFirstOrThrow();

  return prisma.maintenance.create({
    data: {
      materielId: data.materielId,
      branchId: branche.id,
      dateReparation: new Date(data.dateReparation),
      cout: data.cout,
      notes: data.notes,
      reparePar: data.reparePar,
    },
  });
}

export async function listerMaintenances() {
  return prisma.maintenance.findMany({
    include: { materiel: true, reparateur: true },
    orderBy: { dateReparation: 'desc' },
  });
}

export async function listerMaintenancesParMateriel(materielId: string) {
  const maintenances = await prisma.maintenance.findMany({
    where: { materielId },
    orderBy: { dateReparation: 'desc' },
  });

  const coutTotal = maintenances.reduce((sum, m) => sum + Number(m.cout), 0);

  return { materielId, coutTotal, maintenances };
}