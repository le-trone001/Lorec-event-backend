import { prisma } from '../../db/client';

interface CreerLivraisonInput {
  commandeId: string;
  chauffeurId?: string;
  dateLivraison?: string;
  adresse?: string;
}

export async function creerLivraison(data: CreerLivraisonInput) {
  return prisma.livraison.create({
    data: {
      commandeId: data.commandeId,
      chauffeurId: data.chauffeurId,
      dateLivraison: data.dateLivraison ? new Date(data.dateLivraison) : undefined,
      adresse: data.adresse,
    },
  });
}

export async function listerLivraisons(chauffeurId?: string) {
  return prisma.livraison.findMany({
    where: chauffeurId ? { chauffeurId } : undefined,
    include: { commande: { include: { client: true } }, chauffeur: true },
    orderBy: { createdAt: 'desc' },
  });
}

export async function majStatutLivraison(id: string, statut: string) {
  return prisma.livraison.update({
    where: { id },
    data: { statut: statut as any },
  });
}

export async function trouverLivraisonParId(id: string) {
  return prisma.livraison.findUnique({ where: { id } });
}