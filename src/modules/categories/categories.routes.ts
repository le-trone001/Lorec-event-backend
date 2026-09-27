import { FastifyInstance } from 'fastify';
import { verifierAuth } from '../../middlewares/auth.middleware';
import { verifierRole } from '../../middlewares/role.middleware';
import {
  creerCategorie,
  listerCategories,
  modifierCategorie,
  supprimerCategorie,
} from './categories.service';
import { creerCategorieSchema } from './categories.schema';

const ROLES_CATEGORIES = ['admin', 'manager_logistique', 'magasinier'];

export async function categoriesRoutes(app: FastifyInstance) {
  app.post(
    '/categories',
    {
      preHandler: [verifierAuth, verifierRole(ROLES_CATEGORIES)],
      schema: creerCategorieSchema,
    },
    async (request, reply) => {
      const { nom } = request.body as { nom: string };
      const categorie = await creerCategorie(nom);
      return reply.status(201).send(categorie);
    }
  );

  app.get(
    '/categories',
    { preHandler: [verifierAuth, verifierRole(ROLES_CATEGORIES)] },
    async () => {
      return listerCategories();
    }
  );

  app.patch(
    '/categories/:id',
    { preHandler: [verifierAuth, verifierRole(ROLES_CATEGORIES)] },
    async (request, reply) => {
      const { id } = request.params as { id: string };
      const { nom } = request.body as { nom: string };
      const categorie = await modifierCategorie(id, nom);
      return reply.status(200).send(categorie);
    }
  );

  app.delete(
    '/categories/:id',
    { preHandler: [verifierAuth, verifierRole(['admin', 'manager_logistique'])] },
    async (request, reply) => {
      const { id } = request.params as { id: string };
      await supprimerCategorie(id);
      return reply.status(204).send();
    }
  );
}