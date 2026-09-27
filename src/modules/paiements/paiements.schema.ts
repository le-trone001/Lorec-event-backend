export const creerPaiementSchema = {
  body: {
    type: 'object',
    required: ['commandeId', 'montant', 'type', 'methode', 'datePaiement'],
    properties: {
      commandeId: { type: 'string' },
      montant: { type: 'number', minimum: 0.01 },
      type: { type: 'string', enum: ['ACOMPTE', 'SOLDE', 'REMBOURSEMENT'] },
      methode: { type: 'string', enum: ['ESPECES', 'MOBILE_MONEY', 'VIREMENT', 'CHEQUE', 'AUTRE'] },
      datePaiement: { type: 'string' },
    },
  },
};