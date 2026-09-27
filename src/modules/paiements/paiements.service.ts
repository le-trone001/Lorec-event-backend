import { prisma } from '../../db/client';

interface CreerPaiementInput {
  commandeId: string;
  montant: number;
  type: string;
  methode: string;
  datePaiement: string;
  createdById: string;
}

export async function creerPaiement(data: CreerPaiementInput) {
  if (!Number.isFinite(data.montant) || data.montant <= 0) {
    throw new Error('Le montant doit être un nombre positif');
  }

  const commande = await prisma.commande.findUnique({
    where: { id: data.commandeId },
    include: { lignesCommande: true, paiements: true },
  });

  if (!commande) {
    throw new Error('Commande introuvable');
  }

  if (data.type === 'ACOMPTE' || data.type === 'SOLDE') {
    const totalCommande = commande.lignesCommande.reduce(
      (sum, ligne) => sum + Number(ligne.sousTotal),
      0
    );

    const totalPaye = commande.paiements
      .filter((p) => p.type !== 'REMBOURSEMENT')
      .reduce((sum, p) => sum + Number(p.montant), 0);

    const totalRembourse = commande.paiements
      .filter((p) => p.type === 'REMBOURSEMENT')
      .reduce((sum, p) => sum + Number(p.montant), 0);

    const soldeRestant = totalCommande - totalPaye + totalRembourse;

    if (data.montant > soldeRestant) {
      throw new Error(
        `Le montant dépasse le solde restant (${soldeRestant} FCFA restant(s))`
      );
    }
  }

  return prisma.paiement.create({
    data: {
      commandeId: data.commandeId,
      montant: data.montant,
      type: data.type as any,
      methode: data.methode as any,
      datePaiement: new Date(data.datePaiement),
      createdById: data.createdById,
    },
  });
}

export async function listerPaiementsParCommande(commandeId: string) {
  const commande = await prisma.commande.findUniqueOrThrow({
    where: { id: commandeId },
    include: {
      lignesCommande: true,
      paiements: true,
    },
  });

  const totalCommande = commande.lignesCommande.reduce(
    (sum, ligne) => sum + Number(ligne.sousTotal),
    0
  );

  const totalPaye = commande.paiements
    .filter((p) => p.type !== 'REMBOURSEMENT')
    .reduce((sum, p) => sum + Number(p.montant), 0);

  const totalRembourse = commande.paiements
    .filter((p) => p.type === 'REMBOURSEMENT')
    .reduce((sum, p) => sum + Number(p.montant), 0);

  const soldeRestant = totalCommande - totalPaye + totalRembourse;

  return {
    commandeId,
    totalCommande,
    totalPaye,
    soldeRestant,
    paiements: commande.paiements,
  };
}