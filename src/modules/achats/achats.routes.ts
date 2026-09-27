import { FastifyInstance } from 'fastify';
import { verifierAuth } from '../../middlewares/auth.middleware';
import { verifierRole } from '../../middlewares/role.middleware';
import { creerAchat, listerAchats, annulerAchat } from './achats.service';
import { creerAchatSchema } from './achats.schema';

const ROLES_ACHATS = ['admin', 'manager_logistique', 'magasinier'];
const ROLES_ANNULATION = ['admin', 'manager_logistique'];

export async function achatsRoutes(app: FastifyInstance) {
  app.post(
    '/achats',
    {
      preHandler: [verifierAuth, verifierRole(ROLES_ACHATS)],
      schema: creerAchatSchema,
    },
    async (request, reply) => {
      const user = request.user as { id: string };
      const body = request.body as any;

      const achat = await creerAchat({
        ...body,
        createdById: user.id,
      });

      return reply.status(201).send(achat);
    }
  );

  app.get(
    '/achats',
    { preHandler: [verifierAuth, verifierRole(ROLES_ACHATS)] },
    async () => {
      return listerAchats();
    }
  );

  app.patch(
    '/achats/:id/annuler',
    { preHandler: [verifierAuth, verifierRole(ROLES_ANNULATION)] },
    async (request, reply) => {
      const { id } = request.params as { id: string };
      try {
        const achat = await annulerAchat(id);
        return reply.status(200).send(achat);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Erreur inconnue';
        return reply.status(400).send({ error: message });
      }
    }
  );
}