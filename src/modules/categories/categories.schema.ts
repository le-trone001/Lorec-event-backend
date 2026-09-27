export const creerCategorieSchema = {
  body: {
    type: 'object',
    required: ['nom'],
    properties: {
      nom: { type: 'string', minLength: 2 },
    },
  },
};