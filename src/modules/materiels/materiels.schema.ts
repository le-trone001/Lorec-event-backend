export const creerMaterielSchema = {
  body: {
    type: 'object',
    required: ['nom', 'categorieId', 'prixLocation'],
    properties: {
      nom: { type: 'string', minLength: 2 },
      categorieId: { type: 'string' },
      prixLocation: { type: 'number', minimum: 0 },
    },
  },
};