import { FastifyInstance } from 'fastify';
import { verifierAuth } from '../../middlewares/auth.middleware';
import { verifierRole } from '../../middlewares/role.middleware';
import { creerRetour, listerRetours } from './retours.service';
import { creerRetourSchema } from './retours.schema';

const ROLES_RETOURS = [
  'admin',
  'manager_logistique',
  'magasinier',
  'manutentionnaire',
  'superviseur_terrain',
];

export async function retoursRoutes(app: FastifyInstance) {
  app.post(
    '/retours',
    {
      preHandler: [verifierAuth, verifierRole(ROLES_RETOURS)],
      schema: creerRetourSchema,
    },
    async (request, reply) => {
      const user = request.user as { id: string };
      const body = request.body as any;

      const retour = await creerRetour({
        ...body,
        inspectePar: user.id,
      });

      return reply.status(201).send(retour);
    }
  );

  app.get(
    '/retours',
    { preHandler: [verifierAuth, verifierRole(ROLES_RETOURS)] },
    async () => {
      return listerRetours();
    }
  );
}