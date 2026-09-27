import { FastifyInstance } from 'fastify';
import { verifierAuth } from '../../middlewares/auth.middleware';
import { verifierRole } from '../../middlewares/role.middleware';
import {
  creerMateriel,
  listerMateriels,
  modifierMateriel,
  supprimerMateriel,
} from './materiels.service';
import { creerMaterielSchema } from './materiels.schema';

const ROLES_MATERIELS = ['admin', 'manager_logistique', 'magasinier'];

export async function materielsRoutes(app: FastifyInstance) {
  app.post(
    '/materiels',
    {
      preHandler: [verifierAuth, verifierRole(ROLES_MATERIELS)],
      schema: creerMaterielSchema,
    },
    async (request, reply) => {
      const materiel = await creerMateriel(request.body as any);
      return reply.status(201).send(materiel);
    }
  );

  app.get(
    '/materiels',
    { preHandler: [verifierAuth, verifierRole(ROLES_MATERIELS)] },
    async () => {
      return listerMateriels();
    }
  );

  app.patch(
    '/materiels/:id',
    { preHandler: [verifierAuth, verifierRole(ROLES_MATERIELS)] },
    async (request, reply) => {
      const { id } = request.params as { id: string };
      const materiel = await modifierMateriel(id, request.body as any);
      return reply.status(200).send(materiel);
    }
  );

  app.delete(
    '/materiels/:id',
    { preHandler: [verifierAuth, verifierRole(['admin', 'manager_logistique'])] },
    async (request, reply) => {
      const { id } = request.params as { id: string };
      await supprimerMateriel(id);
      return reply.status(204).send();
    }
  );
}