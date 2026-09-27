export const creerRetourSchema = {
  body: {
    type: 'object',
    required: ['commandeId', 'dateRetour', 'lignes'],
    properties: {
      commandeId: { type: 'string' },
      dateRetour: { type: 'string' },
      lignes: {
        type: 'array',
        minItems: 1,
        items: {
          type: 'object',
          required: ['materielId', 'quantiteBonEtat', 'quantiteCassee', 'quantitePerdue'],
          properties: {
            materielId: { type: 'string' },
            quantiteBonEtat: { type: 'integer', minimum: 0 },
            quantiteCassee: { type: 'integer', minimum: 0 },
            quantitePerdue: { type: 'integer', minimum: 0 },
            coutReparation: { type: 'number', minimum: 0 },
          },
        },
      },
    },
  },
};