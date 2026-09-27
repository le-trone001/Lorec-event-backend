import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcrypt';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const ROLES = [
  'admin',
  'manager_logistique',
  'magasinier',
  'superviseur_terrain',
  'chauffeur',
  'manutentionnaire',
];

async function main() {
  console.log('Démarrage du seed...');

  const branche = await prisma.branch.upsert({
    where: { id: 'branch-principale' },
    update: {},
    create: {
      id: 'branch-principale',
      nom: 'Le Roc Event - Entrepôt principal',
      actif: true,
    },
  });
  console.log('Branche créée:', branche.nom);

  const roleMap: Record<string, string> = {};
  for (const nom of ROLES) {
    const role = await prisma.role.upsert({
      where: { nom },
      update: {},
      create: { nom },
    });
    roleMap[nom] = role.id;
  }
  console.log(ROLES.length, 'rôles créés');

  const motDePasse = 'ChangeMoi123!';
  const passwordHash = await bcrypt.hash(motDePasse, 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@lerocevent.com' },
    update: {},
    create: {
      nom: 'Administrateur',
      email: 'admin@lerocevent.com',
      passwordHash,
      roleId: roleMap['admin'],
      branchId: branche.id,
      actif: true,
    },
  });
  console.log('Admin créé:', admin.email, '- mot de passe:', motDePasse);

  // --- Catégories, matériels et stock ---
  const catalogue: Record<string, { nom: string; prix: number; stock: number }[]> = {
    Chaises: [
      { nom: 'Chaise VIP', prix: 1000, stock: 50 },
    ],
    Tables: [
      { nom: 'Tréteau rond + nappe', prix: 2500, stock: 20 },
    ],
    Sonorisation: [
      { nom: 'Sonorisation complète', prix: 40000, stock: 3 },
    ],
  };

  const branchePourStock = await prisma.branch.findFirstOrThrow();

  for (const [nomCategorie, materiels] of Object.entries(catalogue)) {
    const categorie = await prisma.categorie.upsert({
      where: { nom: nomCategorie },
      update: {},
      create: { nom: nomCategorie },
    });

    for (const { nom, prix, stock } of materiels) {
      const idDeterministe = `${categorie.id}-${nom}`.replace(/\s+/g, '-').toLowerCase();
      const materiel = await prisma.materiel.upsert({
        where: { id: idDeterministe },
        update: {},
        create: {
          id: idDeterministe,
          nom,
          categorieId: categorie.id,
          prixLocation: prix,
        },
      });

      await prisma.materielStock.upsert({
        where: {
          materielId_branchId: {
            materielId: materiel.id,
            branchId: branchePourStock.id,
          },
        },
        update: {},
        create: {
          materielId: materiel.id,
          branchId: branchePourStock.id,
          quantiteTotale: stock,
          quantiteDisponible: stock,
        },
      });
    }
  }
  console.log('Catégories, matériels et stock créés/mis à jour.');

  console.log('Seed terminé avec succès.');
}

main()
  .catch((e) => {
    console.error('Erreur:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });