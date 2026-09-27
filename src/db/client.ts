import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

// L'adaptateur : dit à Prisma comment parler à PostgreSQL,
// en utilisant l'adresse stockée dans .env
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

// Une seule instance de PrismaClient pour tout le projet (singleton).
// Toute la logique métier (routes, services) importera "prisma" depuis ce fichier,
// plutôt que de créer une nouvelle connexion à chaque fois.
export const prisma = new PrismaClient({ adapter });