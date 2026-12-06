import bcrypt from 'bcrypt'
import { prisma } from './src/db/client'

async function resetPassword() {
  const ancienEmail = 'admin@lerocevent.com'
  const nouveauNom = 'Fanta Camara'
  const nouveauEmail = 'fanta.camara@lerocevent.com'
  const nouveauMotDePasse = 'LeRocEvent2026!'

  const hash = await bcrypt.hash(nouveauMotDePasse, 10)

  const user = await prisma.user.update({
    where: { email: ancienEmail },
    data: {
      nom: nouveauNom,
      email: nouveauEmail,
      passwordHash: hash,
    },
  })

  console.log('Compte mis à jour :', user.nom, '-', user.email)
}

resetPassword()
  .catch(console.error)
  .finally(() => prisma.$disconnect())