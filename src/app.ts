import Fastify from 'fastify';
import jwt from '@fastify/jwt';
import { prisma } from './db/client';
import { authRoutes } from './modules/auth/auth.routes';
import { clientsRoutes } from './modules/clients/clients.routes';
import { verifierAuth } from './middlewares/auth.middleware';
import { categoriesRoutes } from './modules/categories/categories.routes';
import { materielsRoutes } from './modules/materiels/materiels.routes';
import { commandesRoutes } from './modules/commandes/commandes.routes';
import { livraisonsRoutes } from './modules/livraisons/livraisons.routes';
import { retoursRoutes } from './modules/retours/retours.routes';
import { paiementsRoutes } from './modules/paiements/paiements.routes';
import { usersRoutes } from './modules/users/users.routes';
import { fournisseursRoutes } from './modules/fournisseurs/fournisseurs.routes';
import { achatsRoutes } from './modules/achats/achats.routes';
import { maintenancesRoutes } from './modules/maintenances/maintenances.routes';
import { rapportsRoutes } from './modules/rapports/rapports.routes';
import cors from '@fastify/cors'
import rateLimit from '@fastify/rate-limit'

const app = Fastify({
  logger: true,
});

const allowedOrigins = (process.env.CORS_ORIGINS ?? 'http://localhost:5173,http://localhost:5174')
  .split(',')
  .map((origin) => origin.trim());

app.register(cors, {
  origin: allowedOrigins,
  credentials: true,
});

app.register(rateLimit, {
  max: 300,
  timeWindow: '1 minute',
})

app.register(jwt, {
  secret: process.env.JWT_SECRET as string,
});

app.register(authRoutes);
app.register(clientsRoutes);
app.register(categoriesRoutes);
app.register(materielsRoutes);
app.register(commandesRoutes);
app.register(livraisonsRoutes);
app.register(retoursRoutes);
app.register(paiementsRoutes);
app.register(usersRoutes);
app.register(fournisseursRoutes);
app.register(achatsRoutes);
app.register(maintenancesRoutes);
app.register(rapportsRoutes);

app.get('/health', async () => {
  return { status: 'ok', message: 'Le Roc Event API fonctionne' };
});

app.get('/db-test', { preHandler: verifierAuth }, async () => {
  const roleCount = await prisma.role.count();
  return { message: 'Connexion DB réussie', nombreDeRoles: roleCount };
});

export default app;