import { prisma } from '../../db/client';

export async function creerCategorie(nom: string) {
  return prisma.categorie.create({ data: { nom } });
}

export async function listerCategories() {
  return prisma.categorie.findMany({ orderBy: { nom: 'asc' } });
}
export async function modifierCategorie(id: string, nom: string) {
  return prisma.categorie.update({
    where: { id },
    data: { nom },
  });
}

export async function supprimerCategorie(id: string) {
  return prisma.categorie.delete({
    where: { id },
  });
}