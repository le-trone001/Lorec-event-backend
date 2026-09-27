import { prisma } from '../../db/client';

export async function rentabiliteParMateriel() {
  const materiels = await prisma.materiel.findMany({
    where: { deletedAt: null },
    include: { categorie: true },
  });

  const resultats = await Promise.all(
    materiels.map(async (materiel) => {
      // Revenus = somme des sous-totaux de toutes les lignes de commande pour ce matériel
      const revenus = await prisma.ligneCommande.aggregate({
        where: { materielId: materiel.id },
        _sum: { sousTotal: true },
        _count: true,
      });

      // Coûts de réparation = maintenances + casse enregistrée au retour
      const coutsMaintenances = await prisma.maintenance.aggregate({
        where: { materielId: materiel.id },
        _sum: { cout: true },
      });

      const coutsCasse = await prisma.ligneRetour.aggregate({
        where: { materielId: materiel.id },
        _sum: { coutReparation: true },
      });

      const revenuTotal = Number(revenus._sum.sousTotal ?? 0);
      const coutTotal =
        Number(coutsMaintenances._sum.cout ?? 0) + Number(coutsCasse._sum.coutReparation ?? 0);

      return {
        materielId: materiel.id,
        nom: materiel.nom,
        categorie: materiel.categorie.nom,
        nombreLocations: revenus._count,
        revenuTotal,
        coutTotal,
        rentabiliteNette: revenuTotal - coutTotal,
      };
    })
  );

  // Trié du plus rentable au moins rentable
  return resultats.sort((a, b) => b.rentabiliteNette - a.rentabiliteNette);
}

export async function tableauDeBord() {
  const [totalClients, totalCommandes, totalMateriels, revenusTotaux] = await Promise.all([
    prisma.client.count({ where: { deletedAt: null } }),
    prisma.commande.count({ where: { deletedAt: null } }),
    prisma.materiel.count({ where: { deletedAt: null } }),
    prisma.ligneCommande.aggregate({ _sum: { sousTotal: true } }),
  ]);

  const rentabilite = await rentabiliteParMateriel();
  const materielLePlusRentable = rentabilite[0] ?? null;
  const materielLeMoinsUtilise = [...rentabilite].sort(
    (a, b) => a.nombreLocations - b.nombreLocations
  )[0] ?? null;

  return {
    totalClients,
    totalCommandes,
    totalMateriels,
    revenuTotal: Number(revenusTotaux._sum.sousTotal ?? 0),
    materielLePlusRentable,
    materielLeMoinsUtilise,
  };
}