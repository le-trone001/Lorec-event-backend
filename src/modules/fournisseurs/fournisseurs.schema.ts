export const creerFournisseurSchema = {
  body: {
    type: 'object',
    required: ['nom'],
    properties: {
      nom: { type: 'string', minLength: 2 },
      telephone: { type: 'string' },
      adresse: { type: 'string' },
    },
  },
};