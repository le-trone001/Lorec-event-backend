import bcrypt from 'bcrypt';
import { prisma } from '../../db/client';

interface CreerUserInput {
  nom: string;
  email: string;
  motDePasse: string;
  roleNom: string;
}

export async function creerUser(data: CreerUserInput) {
  const role = await prisma.role.findUniqueOrThrow({
    where: { nom: data.roleNom },
  });

  const branche = await prisma.branch.findFirstOrThrow();
  const passwordHash = await bcrypt.hash(data.motDePasse, 12);

  const user = await prisma.user.create({
    data: {
      nom: data.nom,
      email: data.email,
      passwordHash,
      roleId: role.id,
      branchId: branche.id,
    },
    include: { role: true },
  });

  // On ne renvoie jamais le mot de passe haché, même à l'admin
  const { passwordHash: _, ...userSansMotDePasse } = user;
  return userSansMotDePasse;
}

export async function listerUsers() {
  const users = await prisma.user.findMany({
    where: { deletedAt: null },
    include: { role: true },
    orderBy: { createdAt: 'desc' },
  });

  return users.map(({ passwordHash, ...user }) => user);
}

export async function desactiverUser(id: string) {
  return prisma.user.update({
    where: { id },
    data: { actif: false },
  });
}