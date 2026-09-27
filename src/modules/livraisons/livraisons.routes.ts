import { FastifyInstance } from 'fastify';
import { verifierAuth } from '../../middlewares/auth.middleware';
import { verifierRole } from '../../middlewares/role.middleware';
import {
  creerLivraison,
  listerLivraisons,
  majStatutLivraison,
  trouverLivraisonParId,
} from './livraisons.service';
import { creerLivraisonSchema, majStatutLivraisonSchema } from './livraisons.schema';

const ROLES_GESTION = ['admin', 'manager_logistique', 'superviseur_terrain'];
const ROLES_ACCES = ['admin', 'manager_logistique', 'superviseur_terrain', 'chauffeur'];

export async function livraisonsRoutes(app: FastifyInstance) {
  app.post(
    '/livraisons',
    {
      preHandler: [verifierAuth, verifierRole(ROLES_GESTION)],
      schema: creerLivraisonSchema,
    },
    async (request, reply) => {
      const livraison = await creerLivraison(request.body as any);
      return reply.status(201).send(livraison);
    }
  );

  app.get(
    '/livraisons',
    { preHandler: [verifierAuth, verifierRole(ROLES_ACCES)] },
    async (request) => {
      const user = request.user as { id: string; role: string };

      if (user.role === 'chauffeur') {
        return listerLivraisons(user.id);
      }

      return listerLivraisons();
    }
  );

  app.patch(
    '/livraisons/:id/statut',
    {
      preHandler: [verifierAuth, verifierRole(ROLES_ACCES)],
      schema: majStatutLivraisonSchema,
    },
    async (request, reply) => {
      const { id } = request.params as { id: string };
      const { statut } = request.body as { statut: string };
      const user = request.user as { id: string; role: string };

      if (user.role === 'chauffeur') {
        const livraison = await trouverLivraisonParId(id);
        if (!livraison || livraison.chauffeurId !== user.id) {
          return reply
            .status(403)
            .send({ error: 'Vous ne pouvez modifier que vos propres livraisons' });
        }
      }

      const livraisonMaj = await majStatutLivraison(id, statut);
      return reply.send(livraisonMaj);
    }
  );
}