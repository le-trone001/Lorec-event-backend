import { FastifyInstance } from 'fastify';
import { verifierAuth } from '../../middlewares/auth.middleware';
import { verifierRole } from '../../middlewares/role.middleware';
import { creerCommande, listerCommandes } from './commandes.service';
import { creerCommandeSchema } from './commandes.schema';

const ROLES_CREATION = ['admin', 'manager_logistique'];
const ROLES_LECTURE = [
  'admin',
  'manager_logistique',
  'magasinier',
  'superviseur_terrain',
];

export async function commandesRoutes(app: FastifyInstance) {
  app.post(
    '/commandes',
    {
      preHandler: [verifierAuth, verifierRole(ROLES_CREATION)],
      schema: creerCommandeSchema,
    },
    async (request, reply) => {
      const user = request.user as { id: string };
      const body = request.body as {
        clientId: string;
        dateEvenement: string;
        lignes: { materielId: string; quantite: number }[];
      };

      try {
        const commande = await creerCommande({
          ...body,
          createdById: user.id,
        });
        return reply.status(201).send(commande);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Erreur inconnue';
        return reply.status(400).send({ error: message });
      }
    }
  );

  app.get(
    '/commandes',
    { preHandler: [verifierAuth, verifierRole(ROLES_LECTURE)] },
    async () => {
      return listerCommandes();
    }
  );
}