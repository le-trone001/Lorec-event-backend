export const creerUserSchema = {
  body: {
    type: 'object',
    required: ['nom', 'email', 'motDePasse', 'roleNom'],
    properties: {
      nom: { type: 'string', minLength: 2 },
      email: { type: 'string', format: 'email' },
      motDePasse: { type: 'string', minLength: 8 },
      roleNom: {
        type: 'string',
        enum: [
          'admin',
          'manager_logistique',
          'magasinier',
          'superviseur_terrain',
          'chauffeur',
          'manutentionnaire',
        ],
      },
    },
  },
};