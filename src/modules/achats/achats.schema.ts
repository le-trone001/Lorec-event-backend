export const creerAchatSchema = {
  body: {
    type: 'object',
    required: ['fournisseurId', 'dateAchat', 'lignes'],
    properties: {
      fournisseurId: { type: 'string' },
      dateAchat: { type: 'string' },
      lignes: {
        type: 'array',
        minItems: 1,
        items: {
          type: 'object',
          required: ['materielId', 'quantite', 'prixUnitaire'],
          properties: {
            materielId: { type: 'string' },
            quantite: { type: 'integer', minimum: 1 },
            prixUnitaire: { type: 'number', minimum: 0 },
          },
        },
      },
    },
  },
};