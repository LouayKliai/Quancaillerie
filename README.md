# Quancaillerie — Gestion de Quincaillerie

Application complète de gestion pour quincaillerie : point de vente (POS), suivi de stock, fournisseurs, facturation, tableaux de bord analytiques.

## Stack

| Couche | Technologie |
|---|---|
| Frontend | React 19 + TypeScript + Vite + Chart.js |
| Backend | NestJS + TypeORM |
| Base de données | PostgreSQL 16 |
| Stockage images | MinIO (S3-compatible) |
| Auth | JWT (bcrypt) |
| Conteneurisation | Docker Compose |

## Prérequis

- Docker + Docker Compose

## Démarrage rapide

```bash
docker compose up -d
```

Accès : `http://localhost`

| Service | URL | Identifiants |
|---|---|---|
| Application | http://localhost | `admin` / `admin123` |
| Console MinIO | http://localhost:9001 | `minio` / `minio123` |

## Configuration

Les variables sont dans `docker-compose.yml` (service `backend`) :

| Variable | Défaut | Description |
|---|---|---|
| `ADMIN_USERNAME` | `admin` | Identifiant admin |
| `ADMIN_PASSWORD` | `admin123` | Mot de passe admin |
| `DB_HOST` | `postgres` | Hôte PostgreSQL |
| `MINIO_HOST` | `minio` | Hôte MinIO |

## Développement

```bash
# Backend
cd backend
npm install
npm run start:dev

# Frontend
cd frontend
npm install
npm run dev
```

## API

Documentation complète : [API.md](API.md)

## Structure

```
Quancaillerie/
├── backend/              # API NestJS
│   ├── src/
│   │   ├── auth/         # Authentification (JWT)
│   │   ├── produit/      # CRUD produits + upload image
│   │   ├── fournisseur/  # CRUD fournisseurs
│   │   ├── facture/      # Facturation
│   │   ├── config/       # Configuration magasin
│   │   ├── rapports/     # Statistiques
│   │   ├── minio/        # Service de stockage
│   │   └── produit-fournisseur/  # Liaison N-N
│   └── Dockerfile
├── frontend/             # App React
│   ├── src/
│   │   ├── components/   # Layout, Modal, etc.
│   │   ├── contexts/     # AuthContext, AppContext
│   │   ├── pages/        # Analyse, Caisse, Produits, Stock, etc.
│   │   └── services/     # API, PDF, Palettes
│   └── Dockerfile
├── docker-compose.yml    # Orchestration 4 services
└── API.md                # Documentation des endpoints
```
