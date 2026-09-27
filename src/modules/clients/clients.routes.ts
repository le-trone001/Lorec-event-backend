import { FastifyInstance } from 'fastify';
import { verifierAuth } from '../../middlewares/auth.middleware';
import { creerClient, listerClients } from './clients.service';
import { creerClientSchema } from './clients.schema';

export async function clientsRoutes(app: FastifyInstance) {
  app.post(
    '/clients',
    { preHandler: verifierAuth, schema: creerClientSchema },
    async (request, reply) => {
      const client = await creerClient(request.body as any);
      return reply.status(201).send(client);
    }
  );

  app.get('/clients', { preHandler: verifierAuth }, async () => {
    return listerClients();
  });
}