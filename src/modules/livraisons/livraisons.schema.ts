export const creerLivraisonSchema = {
  body: {
    type: 'object',
    required: ['commandeId'],
    properties: {
      commandeId: { type: 'string' },
      chauffeurId: { type: 'string' },
      dateLivraison: { type: 'string' },
      adresse: { type: 'string' },
    },
  },
};

export const majStatutLivraisonSchema = {
  body: {
    type: 'object',
    required: ['statut'],
    properties: {
      statut: {
        type: 'string',
        enum: ['PLANIFIEE', 'EN_COURS', 'LIVREE', 'ECHOUEE'],
      },
    },
  },
};