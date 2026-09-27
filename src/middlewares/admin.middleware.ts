import { FastifyRequest, FastifyReply } from 'fastify';

export async function verifierAdmin(request: FastifyRequest, reply: FastifyReply) {
  const user = request.user as { role: string };

  if (user.role !== 'admin') {
    return reply.status(403).send({ error: 'Accès réservé aux administrateurs' });
  }
}