# Le Roc Event — Documentation API

Base URL (développement) : `http://localhost:3000`

Toutes les routes protégées nécessitent un header `Authorization: Bearer <token>`, obtenu via `POST /auth/login`. Le token expire après 8h.

---

## Auth

### `POST /auth/login`
Connexion, renvoie un token JWT.

**Body**
{ "email": "admin@lerocevent.com", "motDePasse": "..." }

**Réponse 200**
{ "token": "...", "user": { "id": "...", "nom": "...", "email": "...", "role": "admin" } }

---

## Clients

| Méthode | Route | Auth | Description |
|---|---|---|---|
| POST | /clients | Oui | Créer un client |
| GET | /clients | Oui | Lister les clients |

**Body POST**
{ "nom": "...", "telephone": "...", "email": "...", "adresse": "..." }
(nom obligatoire, le reste optionnel)

---

## Categories

| Méthode | Route | Auth | Description |
|---|---|---|---|
| POST | /categories | Oui | Créer une catégorie |
| GET | /categories | Oui | Lister les catégories |

**Body POST**
{ "nom": "..." }

---

## Materiels

| Méthode | Route | Auth | Description |
|---|---|---|---|
| POST | /materiels | Oui | Créer un matériel |
| GET | /materiels | Oui | Lister les matériels (avec catégorie incluse) |

**Body POST**
{ "nom": "...", "categorieId": "...", "prixLocation": 1000 }

---

## Commandes

| Méthode | Route | Auth | Description |
|---|---|---|---|
| POST | /commandes | Oui | Créer une commande (vérifie le stock, décrémente automatiquement) |
| GET | /commandes | Oui | Lister les commandes |

**Body POST**
{
  "clientId": "...",
  "dateEvenement": "2026-09-15",
  "lignes": [
    { "materielId": "...", "quantite": 5 }
  ]
}

**Erreur 400** si stock insuffisant :
{ "error": "Stock insuffisant pour X : 3 disponible(s), 10 demandé(s)" }

---

## Livraisons

| Méthode | Route | Auth | Description |
|---|---|---|---|
| POST | /livraisons | Oui | Créer une livraison liée à une commande |
| GET | /livraisons | Oui | Lister les livraisons |
| PATCH | /livraisons/:id/statut | Oui | Changer le statut |

**Body POST**
{ "commandeId": "...", "chauffeurId": "...", "adresse": "..." }

**Body PATCH**
{ "statut": "PLANIFIEE" }
Valeurs possibles : PLANIFIEE, EN_COURS, LIVREE, ECHOUEE

---

## Retours

| Méthode | Route | Auth | Description |
|---|---|---|---|
| POST | /retours | Oui | Enregistrer un retour (met à jour le stock automatiquement) |
| GET | /retours | Oui | Lister les retours |

**Body POST**
{
  "commandeId": "...",
  "dateRetour": "2026-10-02",
  "lignes": [
    {
      "materielId": "...",
      "quantiteBonEtat": 1,
      "quantiteCassee": 0,
      "quantitePerdue": 0,
      "coutReparation": 0
    }
  ]
}

---

## Paiements

| Méthode | Route | Auth | Description |
|---|---|---|---|
| POST | /paiements | Oui | Enregistrer un paiement |
| GET | /commandes/:commandeId/paiements | Oui | Résumé financier d'une commande |

**Body POST**
{
  "commandeId": "...",
  "montant": 20000,
  "type": "ACOMPTE",
  "methode": "MOBILE_MONEY",
  "datePaiement": "2026-09-20"
}
type : ACOMPTE, SOLDE, REMBOURSEMENT
methode : ESPECES, MOBILE_MONEY, VIREMENT, CHEQUE, AUTRE

**Réponse GET**
{
  "commandeId": "...",
  "totalCommande": 500,
  "totalPaye": 20000,
  "soldeRestant": -19500,
  "paiements": [...]
}

---

## Users (réservé aux admins)

| Méthode | Route | Auth | Description |
|---|---|---|---|
| POST | /users | Admin uniquement | Créer un compte employé |
| GET | /users | Admin uniquement | Lister les employés |
| PATCH | /users/:id/desactiver | Admin uniquement | Désactiver un compte |

**Body POST**
{
  "nom": "...",
  "email": "...",
  "motDePasse": "...",
  "roleNom": "magasinier"
}
roleNom : admin, manager_logistique, magasinier, superviseur_terrain, chauffeur, manutentionnaire

**Erreur 403** si non-admin : { "error": "Accès réservé aux administrateurs" }

---

## Fournisseurs

| Méthode | Route | Auth | Description |
|---|---|---|---|
| POST | /fournisseurs | Oui | Créer un fournisseur |
| GET | /fournisseurs | Oui | Lister les fournisseurs |

**Body POST**
{ "nom": "...", "telephone": "...", "adresse": "..." }

---

## Achats

| Méthode | Route | Auth | Description |
|---|---|---|---|
| POST | /achats | Oui | Enregistrer un achat (augmente le stock automatiquement) |
| GET | /achats | Oui | Lister les achats |

**Body POST**
{
  "fournisseurId": "...",
  "dateAchat": "2026-08-06",
  "lignes": [
    { "materielId": "...", "quantite": 20, "prixUnitaire": 80 }
  ]
}

---

## Maintenances

| Méthode | Route | Auth | Description |
|---|---|---|---|
| POST | /maintenances | Oui | Enregistrer une réparation |
| GET | /maintenances | Oui | Lister toutes les maintenances |
| GET | /materiels/:materielId/maintenances | Oui | Historique + coût total pour un matériel |

**Body POST**
{ "materielId": "...", "dateReparation": "2026-08-05", "cout": 5000, "notes": "..." }

---

## Rapports

| Méthode | Route | Auth | Description |
|---|---|---|---|
| GET | /rapports/rentabilite | Oui | Rentabilité par matériel, triée du plus au moins rentable |
| GET | /rapports/dashboard | Oui | Vue d'ensemble (totaux, matériel le plus rentable/le moins utilisé) |

---

## Routes utilitaires

| Méthode | Route | Auth | Description |
|---|---|---|---|
| GET | /health | Non | Vérifier que le serveur tourne |
| GET | /db-test | Oui | Vérifier la connexion à la base de données |

---

## Codes de réponse utilisés

| Code | Signification |
|---|---|
| 200 | Succès (lecture) |
| 201 | Créé avec succès |
| 400 | Erreur de validation ou stock insuffisant |
| 401 | Token manquant ou invalide |
| 403 | Connecté mais rôle insuffisant |
| 500 | Erreur serveur inattendue |