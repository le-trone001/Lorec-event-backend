import { prisma } from '../../db/client';

interface LigneAchatInput {
  materielId: string;
  quantite: number;
  prixUnitaire: number;
}

interface CreerAchatInput {
  fournisseurId: string;
  dateAchat: string;
  lignes: LigneAchatInput[];
  createdById: string;
}

export async function creerAchat(data: CreerAchatInput) {
  const branche = await prisma.branch.findFirstOrThrow();

  return prisma.$transaction(async (tx) => {
    const achat = await tx.achat.create({
      data: {
        fournisseurId: data.fournisseurId,
        branchId: branche.id,
        dateAchat: new Date(data.dateAchat),
        statut: 'RECU',
        createdById: data.createdById,
        lignesAchat: {
          create: data.lignes.map((l) => ({
            materielId: l.materielId,
            quantite: l.quantite,
            prixUnitaire: l.prixUnitaire,
          })),
        },
      },
      include: { lignesAchat: true },
    });

    for (const ligne of data.lignes) {
      await tx.materielStock.upsert({
        where: {
          materielId_branchId: { materielId: ligne.materielId, branchId: branche.id },
        },
        update: {
          quantiteTotale: { increment: ligne.quantite },
          quantiteDisponible: { increment: ligne.quantite },
        },
        create: {
          materielId: ligne.materielId,
          branchId: branche.id,
          quantiteTotale: ligne.quantite,
          quantiteDisponible: ligne.quantite,
        },
      });

      await tx.mouvementStock.create({
        data: {
          materielId: ligne.materielId,
          branchId: branche.id,
          type: 'AJOUT_ACHAT',
          quantite: ligne.quantite,
          referenceId: achat.id,
        },
      });
    }

    return achat;
  });
}

export async function listerAchats() {
  return prisma.achat.findMany({
    include: {
      fournisseur: true,
      lignesAchat: { include: { materiel: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function annulerAchat(id: string) {
  const branche = await prisma.branch.findFirstOrThrow();

  return prisma.$transaction(async (tx) => {
    const achat = await tx.achat.findUnique({
      where: { id },
      include: { lignesAchat: true },
    });

    if (!achat) {
      throw new Error('Achat introuvable');
    }

    if (achat.statut === 'ANNULE') {
      throw new Error('Cet achat est déjà annulé');
    }

    for (const ligne of achat.lignesAchat) {
      const resultat = await tx.materielStock.updateMany({
        where: {
          materielId: ligne.materielId,
          branchId: branche.id,
          quantiteDisponible: { gte: ligne.quantite },
        },
        data: {
          quantiteTotale: { decrement: ligne.quantite },
          quantiteDisponible: { decrement: ligne.quantite },
        },
      });

      if (resultat.count === 0) {
        throw new Error(
          `Impossible d'annuler : du stock de "${ligne.materielId}" a déjà été utilisé dans des commandes`
        );
      }

      await tx.mouvementStock.create({
  data: {
    materielId: ligne.materielId,
    branchId: branche.id,
    type: 'AJUSTEMENT_MANUEL',
    quantite: ligne.quantite,
    referenceId: achat.id,
  },
});
    }

    return tx.achat.update({
      where: { id },
      data: { statut: 'ANNULE' },
    });
  });
}