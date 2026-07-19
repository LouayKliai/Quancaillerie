# API — Dashboard Quincaillerie

Base URL : `http://localhost:3000/api`

---

## Auth

### POST /auth/register
```json
{ "username": "admin", "password": "admin123" }
```

### POST /auth/login
```json
{ "username": "admin", "password": "admin123" }
```
→ `{ "access_token": "eyJ..." }`

---

## Produits

### GET /produits
`?search=nom` (optionnel)

### GET /produits/stock-faible

### GET /produits/:id

### POST /produits
```json
{
  "nom": "Marteau",
  "description": "Marteau de charpentier 500g",
  "prix": 15.99,
  "quantite_stock": 50,
  "seuil_minimal": 5,
  "image_url": null
}
```

### PUT /produits/:id
```json
{
  "prix": 14.99,
  "quantite_stock": 45
}
```

### DELETE /produits/:id

---

## Fournisseurs

### GET /fournisseurs

### GET /fournisseurs/:id

### POST /fournisseurs
```json
{ "nom": "Brico Dépôt", "contact": "contact@bricodepot.fr" }
```

### PUT /fournisseurs/:id
```json
{ "contact": "nouveau@contact.fr" }
```

### DELETE /fournisseurs/:id

---

## Produit-Fournisseur (N-N)

### GET /produits/:produitId/fournisseurs
→ liste avec détails du fournisseur

### POST /produits/:produitId/fournisseurs
```json
{ "fournisseur_id": 1, "prix_achat": 8.50 }
```

### DELETE /produits/:produitId/fournisseurs/:fournisseurId

---

## Factures

### POST /factures
```json
{
  "lignes": [
    { "produit_id": 1, "quantite": 3 },
    { "produit_id": 2, "quantite": 10 }
  ]
}
```
→ stock décrémenté automatiquement, 400 si stock insuffisant

### GET /factures

### GET /factures/:id

---

## Rapports

### GET /rapports/produits-plus-vendus
`?date_debut=2026-01-01&date_fin=2026-12-31`

### GET /rapports/ventes-par-periode
`?granularite=jour|semaine|mois`

---

## Config

### GET /config
→ `{ "id": 1, "nom": "...", "adresse": "..." }` (créé auto si vide)

### PUT /config
```json
{ "nom": "Ma Quincaillerie", "adresse": "42 Rue du Commerce, 75001 Paris" }
```
