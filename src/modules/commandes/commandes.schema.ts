export const creerCommandeSchema = {
  body: {
    type: 'object',
    required: ['clientId', 'dateEvenement', 'lignes'],
    properties: {
      clientId: { type: 'string' },
      dateEvenement: { type: 'string' },
      lignes: {
        type: 'array',
        minItems: 1,
        items: {
          type: 'object',
          required: ['materielId', 'quantite'],
          properties: {
            materielId: { type: 'string' },
            quantite: { type: 'integer', minimum: 1 },
          },
        },
      },
    },
  },
};