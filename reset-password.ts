import bcrypt from 'bcrypt'
import { prisma } from './src/db/client'

async function resetPassword() {
  const email = 'admin@lerocevent.com'
  const nouveauMotDePasse = 'MotDePasse123'

  const hash = await bcrypt.hash(nouveauMotDePasse, 10)

  const user = await prisma.user.update({
    where: { email },
    data: { passwordHash: hash },
  })

  console.log('Mot de passe mis à jour pour :', user.email)
}

resetPassword()
  .catch(console.error)
  .finally(() => prisma.$disconnect())