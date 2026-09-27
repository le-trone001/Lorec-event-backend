import { FastifyInstance } from 'fastify';
import { verifierAuth } from '../../middlewares/auth.middleware';
import { verifierRole } from '../../middlewares/role.middleware';
import {
  creerFournisseur,
  listerFournisseurs,
  modifierFournisseur,
  supprimerFournisseur,
} from './fournisseurs.service';
import { creerFournisseurSchema } from './fournisseurs.schema';

const ROLES_FOURNISSEURS = ['admin', 'manager_logistique'];

export async function fournisseursRoutes(app: FastifyInstance) {
  app.post(
    '/fournisseurs',
    {
      preHandler: [verifierAuth, verifierRole(ROLES_FOURNISSEURS)],
      schema: creerFournisseurSchema,
    },
    async (request, reply) => {
      const fournisseur = await creerFournisseur(request.body as any);
      return reply.status(201).send(fournisseur);
    }
  );

  app.get(
    '/fournisseurs',
    { preHandler: [verifierAuth, verifierRole(ROLES_FOURNISSEURS)] },
    async () => {
      return listerFournisseurs();
    }
  );

  app.patch(
    '/fournisseurs/:id',
    { preHandler: [verifierAuth, verifierRole(ROLES_FOURNISSEURS)] },
    async (request, reply) => {
      const { id } = request.params as { id: string };
      const fournisseur = await modifierFournisseur(id, request.body as any);
      return reply.status(200).send(fournisseur);
    }
  );

  app.delete(
    '/fournisseurs/:id',
    { preHandler: [verifierAuth, verifierRole(ROLES_FOURNISSEURS)] },
    async (request, reply) => {
      const { id } = request.params as { id: string };
      await supprimerFournisseur(id);
      return reply.status(204).send();
    }
  );
}