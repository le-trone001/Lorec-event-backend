import { FastifyInstance } from 'fastify';
import { verifierAuth } from '../../middlewares/auth.middleware';
import { verifierAdmin } from '../../middlewares/admin.middleware';
import { creerUser, listerUsers, desactiverUser } from './users.service';
import { creerUserSchema } from './users.schema';

export async function usersRoutes(app: FastifyInstance) {
  app.post(
    '/users',
    { preHandler: [verifierAuth, verifierAdmin], schema: creerUserSchema },
    async (request, reply) => {
      const user = await creerUser(request.body as any);
      return reply.status(201).send(user);
    }
  );

  app.get('/users', { preHandler: [verifierAuth, verifierAdmin] }, async () => {
    return listerUsers();
  });

  app.patch(
    '/users/:id/desactiver',
    { preHandler: [verifierAuth, verifierAdmin] },
    async (request) => {
      const { id } = request.params as { id: string };
      return desactiverUser(id);
    }
  );
}