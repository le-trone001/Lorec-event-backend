export const creerClientSchema = {
  body: {
    type: 'object',
    required: ['nom'],
    properties: {
      nom: { type: 'string', minLength: 2 },
      telephone: { type: 'string' },
      email: { type: 'string', format: 'email' },
      adresse: { type: 'string' },
    },
  },
};