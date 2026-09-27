import { FastifyInstance } from 'fastify';
import { verifierAuth } from '../../middlewares/auth.middleware';
import {
  creerMaintenance,
  listerMaintenances,
  listerMaintenancesParMateriel,
} from './maintenances.service';
import { creerMaintenanceSchema } from './maintenances.schema';

export async function maintenancesRoutes(app: FastifyInstance) {
  app.post(
    '/maintenances',
    { preHandler: verifierAuth, schema: creerMaintenanceSchema },
    async (request, reply) => {
      const user = request.user as { id: string };
      const body = request.body as any;

      const maintenance = await creerMaintenance({
        ...body,
        reparePar: user.id,
      });

      return reply.status(201).send(maintenance);
    }
  );

  app.get('/maintenances', { preHandler: verifierAuth }, async () => {
    return listerMaintenances();
  });

  app.get(
    '/materiels/:materielId/maintenances',
    { preHandler: verifierAuth },
    async (request) => {
      const { materielId } = request.params as { materielId: string };
      return listerMaintenancesParMateriel(materielId);
    }
  );
}