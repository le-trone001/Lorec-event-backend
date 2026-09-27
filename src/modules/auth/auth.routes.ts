import { FastifyInstance } from 'fastify';
import { verifierIdentifiants } from './auth.service';

export async function authRoutes(app: FastifyInstance) {
  app.post(
    '/auth/login',
    {
      config: {
        rateLimit: {
          max: 5,
          timeWindow: '15 minutes',
        },
      },
    },
    async (request, reply) => {
      const { email, motDePasse } = request.body as { email: string; motDePasse: string };

      const user = await verifierIdentifiants(email, motDePasse);

      if (!user) {
        return reply.status(401).send({ error: 'Email ou mot de passe incorrect' });
      }

      const token = app.jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        { expiresIn: '8h' }
      );

      return { token, user };
    }
  );
}