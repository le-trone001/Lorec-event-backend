import { prisma } from '../../db/client';

interface CreerClientInput {
  nom: string;
  telephone?: string;
  email?: string;
  adresse?: string;
}

export async function creerClient(data: CreerClientInput) {
  return prisma.client.create({ data });
}

export async function listerClients() {
  return prisma.client.findMany({
    where: { deletedAt: null },
    orderBy: { createdAt: 'desc' },
  });
}