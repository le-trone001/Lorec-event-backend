import bcrypt from 'bcrypt'
import { prisma } from './src/db/client'

async function resetTestData() {
  console.log('Suppression des données de test...')

  await prisma.paiement.deleteMany({})
  await prisma.ligneRetour.deleteMany({})
  await prisma.retour.deleteMany({})
  await prisma.livraison.deleteMany({})
  await prisma.ligneCommande.deleteMany({})
  await prisma.commande.deleteMany({})
  await prisma.ligneAchat.deleteMany({})
  await prisma.achat.deleteMany({})
  await prisma.mouvementStock.deleteMany({})
  await prisma.maintenance.deleteMany({})
  await prisma.client.deleteMany({})
  await prisma.fournisseur.deleteMany({})
  await prisma.user.deleteMany({})

  console.log('Données de test supprimées.')

  const branche = await prisma.branch.findFirstOrThrow()

  const roleAdmin = await prisma.role.findUniqueOrThrow({ where: { nom: 'admin' } })

  const hash = await bcrypt.hash('AdminLeRoc2026!', 10)

  const admin = await prisma.user.create({
    data: {
      nom: 'Administrateur',
      email: 'admin@lerocevent.com',
      passwordHash: hash,
      roleId: roleAdmin.id,
    },
  })

  console.log('Nouveau compte admin créé :', admin.email, '/ mot de passe: AdminLeRoc2026!')
}

resetTestData()
  .catch(console.error)
  .finally(() => prisma.$disconnect())