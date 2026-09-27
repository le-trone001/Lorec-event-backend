import { prisma } from '../../db/client';

interface LigneInput {
  materielId: string;
  quantite: number;
}

interface CreerCommandeInput {
  clientId: string;
  dateEvenement: string;
  lignes: LigneInput[];
  createdById: string;
}

export async function creerCommande(data: CreerCommandeInput) {
  const branche = await prisma.branch.findFirstOrThrow();

  const materielIds = data.lignes.map((l) => l.materielId);
  const materiels = await prisma.materiel.findMany({
    where: { id: { in: materielIds } },
  });

  const lignesAvecPrix = data.lignes.map((ligne) => {
    const materiel = materiels.find((m) => m.id === ligne.materielId);
    if (!materiel) {
      throw new Error(`Matériel introuvable: ${ligne.materielId}`);
    }

    const prixUnitaire = Number(materiel.prixLocation);
    return {
      materielId: ligne.materielId,
      quantite: ligne.quantite,
      prixUnitaire,
      sousTotal: prixUnitaire * ligne.quantite,
      nomMateriel: materiel.nom,
    };
  });

  return prisma.$transaction(async (tx) => {
    for (const ligne of lignesAvecPrix) {
      const resultat = await tx.materielStock.updateMany({
        where: {
          materielId: ligne.materielId,
          branchId: branche.id,
          quantiteDisponible: { gte: ligne.quantite },
        },
        data: {
          quantiteDisponible: { decrement: ligne.quantite },
        },
      });

      if (resultat.count === 0) {
        const stockActuel = await tx.materielStock.findUnique({
          where: {
            materielId_branchId: { materielId: ligne.materielId, branchId: branche.id },
          },
        });
        const disponible = stockActuel?.quantiteDisponible ?? 0;
        throw new Error(
          `Stock insuffisant pour "${ligne.nomMateriel}" : ${disponible} disponible(s), ${ligne.quantite} demandé(s)`
        );
      }
    }

    const commande = await tx.commande.create({
      data: {
        clientId: data.clientId,
        branchId: branche.id,
        dateEvenement: new Date(data.dateEvenement),
        createdById: data.createdById,
        lignesCommande: {
          create: lignesAvecPrix.map(({ nomMateriel, ...ligne }) => ligne),
        },
      },
      include: { lignesCommande: true, client: true },
    });

    for (const ligne of lignesAvecPrix) {
      await tx.mouvementStock.create({
        data: {
          materielId: ligne.materielId,
          branchId: branche.id,
          type: 'SORTIE_LOCATION',
          quantite: ligne.quantite,
          referenceId: commande.id,
        },
      });
    }

    return commande;
  });
}

export async function listerCommandes() {
  return prisma.commande.findMany({
    where: { deletedAt: null },
    include: {
      client: true,
      lignesCommande: { include: { materiel: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
}