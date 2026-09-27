import { prisma } from '../../db/client';

interface LigneRetourInput {
  materielId: string;
  quantiteBonEtat: number;
  quantiteCassee: number;
  quantitePerdue: number;
  coutReparation?: number;
}

interface CreerRetourInput {
  commandeId: string;
  dateRetour: string;
  lignes: LigneRetourInput[];
  inspectePar: string;
}

export async function creerRetour(data: CreerRetourInput) {
  const branche = await prisma.branch.findFirstOrThrow();

  return prisma.$transaction(async (tx) => {
    const retour = await tx.retour.create({
      data: {
        commandeId: data.commandeId,
        dateRetour: new Date(data.dateRetour),
        inspectePar: data.inspectePar,
        lignesRetour: {
          create: data.lignes.map((l) => ({
            materielId: l.materielId,
            quantiteBonEtat: l.quantiteBonEtat,
            quantiteCassee: l.quantiteCassee,
            quantitePerdue: l.quantitePerdue,
            coutReparation: l.coutReparation ?? 0,
          })),
        },
      },
      include: { lignesRetour: true },
    });

    for (const ligne of data.lignes) {
      // Le bon état redevient disponible à la location
      if (ligne.quantiteBonEtat > 0) {
        await tx.materielStock.update({
          where: {
            materielId_branchId: { materielId: ligne.materielId, branchId: branche.id },
          },
          data: { quantiteDisponible: { increment: ligne.quantiteBonEtat } },
        });

        await tx.mouvementStock.create({
          data: {
            materielId: ligne.materielId,
            branchId: branche.id,
            type: 'RETOUR_BON_ETAT',
            quantite: ligne.quantiteBonEtat,
            referenceId: retour.id,
          },
        });
      }

      // Cassé/perdu : perte définitive du stock total
      const perte = ligne.quantiteCassee + ligne.quantitePerdue;
      if (perte > 0) {
        await tx.materielStock.update({
          where: {
            materielId_branchId: { materielId: ligne.materielId, branchId: branche.id },
          },
          data: { quantiteTotale: { decrement: perte } },
        });

        if (ligne.quantiteCassee > 0) {
          await tx.mouvementStock.create({
            data: {
              materielId: ligne.materielId,
              branchId: branche.id,
              type: 'CASSE',
              quantite: ligne.quantiteCassee,
              referenceId: retour.id,
            },
          });
        }

        if (ligne.quantitePerdue > 0) {
          await tx.mouvementStock.create({
            data: {
              materielId: ligne.materielId,
              branchId: branche.id,
              type: 'PERTE',
              quantite: ligne.quantitePerdue,
              referenceId: retour.id,
            },
          });
        }
      }
    }

    return retour;
  });
}

export async function listerRetours() {
  return prisma.retour.findMany({
    include: {
      commande: { include: { client: true } },
      lignesRetour: { include: { materiel: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
}