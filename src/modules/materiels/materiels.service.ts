import { prisma } from '../../db/client';

interface CreerMaterielInput {
  nom: string;
  categorieId: string;
  prixLocation: number;
}

export async function creerMateriel(data: CreerMaterielInput) {
  return prisma.materiel.create({ data });
}

export async function listerMateriels() {
  return prisma.materiel.findMany({
    where: { deletedAt: null },
    include: { categorie: true, stocks: true },
    orderBy: { nom: 'asc' },
  });
}

export async function modifierMateriel(
  id: string,
  data: Partial<CreerMaterielInput>
) {
  return prisma.materiel.update({
    where: { id },
    data,
  });
}

export async function supprimerMateriel(id: string) {
  return prisma.materiel.update({
    where: { id },
    data: { deletedAt: new Date() },
  });
}