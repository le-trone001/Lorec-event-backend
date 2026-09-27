import { FastifyInstance } from 'fastify';
import { verifierAuth } from '../../middlewares/auth.middleware';
import { rentabiliteParMateriel, tableauDeBord } from './rapports.service';

export async function rapportsRoutes(app: FastifyInstance) {
  app.get('/rapports/rentabilite', { preHandler: verifierAuth }, async () => {
    return rentabiliteParMateriel();
  });

  app.get('/rapports/dashboard', { preHandler: verifierAuth }, async () => {
    return tableauDeBord();
  });
}