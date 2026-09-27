import bcrypt from 'bcrypt';
import { prisma } from '../../db/client';

export async function verifierIdentifiants(email: string, motDePasse: string) {
  const user = await prisma.user.findUnique({
    where: { email },
    include: { role: true },
  });

  if (!user || !user.actif) {
    return null;
  }

  const motDePasseValide = await bcrypt.compare(motDePasse, user.passwordHash);
  if (!motDePasseValide) {
    return null;
  }

  return {
    id: user.id,
    nom: user.nom,
    email: user.email,
    role: user.role.nom,
  };
}