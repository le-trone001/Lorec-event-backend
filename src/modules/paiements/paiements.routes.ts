import { FastifyInstance } from 'fastify';
import { verifierAuth } from '../../middlewares/auth.middleware';
import { verifierRole } from '../../middlewares/role.middleware';
import { creerPaiement, listerPaiementsParCommande } from './paiements.service';
import { creerPaiementSchema } from './paiements.schema';

export async function paiementsRoutes(app: FastifyInstance) {
  app.post(
    '/paiements',
    {
      preHandler: [verifierAuth, verifierRole(['admin', 'manager_logistique'])],
      schema: creerPaiementSchema,
    },
    async (request, reply) => {
      const user = request.user as { id: string };
      const body = request.body as any;

      const paiement = await creerPaiement({
        ...body,
        createdById: user.id,
      });

      return reply.status(201).send(paiement);
    }
  );

  app.get(
    '/commandes/:commandeId/paiements',
    { preHandler: [verifierAuth, verifierRole(['admin', 'manager_logistique'])] },
    async (request) => {
      const { commandeId } = request.params as { commandeId: string };
      return listerPaiementsParCommande(commandeId);
    }
  );
}