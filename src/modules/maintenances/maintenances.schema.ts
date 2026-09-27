export const creerMaintenanceSchema = {
  body: {
    type: 'object',
    required: ['materielId', 'dateReparation', 'cout'],
    properties: {
      materielId: { type: 'string' },
      dateReparation: { type: 'string' },
      cout: { type: 'number', minimum: 0 },
      notes: { type: 'string' },
    },
  },
};