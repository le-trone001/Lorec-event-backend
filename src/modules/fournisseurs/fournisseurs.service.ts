import { prisma } from '../../db/client';

interface CreerFournisseurInput {
  nom: string;
  telephone?: string;
  adresse?: string;
}

export async function creerFournisseur(data: CreerFournisseurInput) {
  return prisma.fournisseur.create({ data });
}

export async function listerFournisseurs() {
  return prisma.fournisseur.findMany({
    where: { deletedAt: null },
    orderBy: { nom: 'asc' },
  });
}

export async function modifierFournisseur(
  id: string,
  data: Partial<CreerFournisseurInput>
) {
  return prisma.fournisseur.update({
    where: { id },
    data,
  });
}

export async function supprimerFournisseur(id: string) {
  return prisma.fournisseur.update({
    where: { id },
    data: { deletedAt: new Date() },
  });
}