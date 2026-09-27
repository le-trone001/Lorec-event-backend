import { FastifyRequest, FastifyReply } from 'fastify';

export function verifierRole(rolesAutorises: string[]) {
  return async function (request: FastifyRequest, reply: FastifyReply) {
    const user = request.user as { role: string };

    if (!rolesAutorises.includes(user.role)) {
      return reply.status(403).send({ error: 'Accès non autorisé pour votre rôle' });
    }
  };
}