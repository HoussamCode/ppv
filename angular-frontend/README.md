# Hotel Reservation Frontend

Application Angular moderne pour la gestion des réservations d'hôtels, communiquant avec un backend Spring Boot via une API Gateway.

## Prérequis

- Node.js (version 18 ou supérieure)
- npm ou yarn

## Installation

1. Installer les dépendances :
```bash
npm install
```

## Configuration

L'URL de l'API est configurée dans `src/environments/environment.ts`. Par défaut, elle pointe vers `http://localhost:8888` (port du Gateway).

## Démarrage

Pour démarrer l'application en mode développement :

```bash
npm start
```

L'application sera accessible sur `http://localhost:4200`.

## Structure du projet

```
src/
├── app/
│   ├── components/          # Composants réutilisables
│   │   ├── layout/          # Layout principal
│   │   └── navbar/          # Barre de navigation
│   ├── guards/              # Guards de routage
│   │   └── auth.guard.ts    # Protection des routes
│   ├── interceptors/        # Intercepteurs HTTP
│   │   └── http-error.interceptor.ts
│   ├── models/              # Modèles TypeScript
│   │   ├── hotel.model.ts
│   │   ├── reservation.model.ts
│   │   └── user.model.ts
│   ├── pages/               # Pages principales
│   │   ├── login/           # Page de connexion
│   │   ├── hotel-list/      # Liste des hôtels
│   │   ├── hotel-detail/    # Détails d'un hôtel
│   │   ├── reservation-list/# Liste des réservations
│   │   └── reservation-form/# Formulaire de réservation
│   ├── services/            # Services Angular
│   │   ├── auth.service.ts
│   │   ├── hotel.service.ts
│   │   ├── reservation.service.ts
│   │   └── error-handler.service.ts
│   ├── app.component.ts
│   ├── app.module.ts
│   └── app-routing.module.ts
├── environments/            # Configuration d'environnement
└── styles.scss              # Styles globaux
```

## Fonctionnalités

- **Authentification** : Système de connexion simple
- **Liste des hôtels** : Affichage avec recherche et pagination
- **Détails d'un hôtel** : Informations complètes et chambres disponibles
- **Gestion des réservations** : CRUD complet (création, lecture, mise à jour, suppression)
- **Interface moderne** : Utilisation d'Angular Material
- **Gestion des erreurs** : Affichage des messages d'erreur via des notifications

## Endpoints API utilisés

L'application communique avec le Gateway sur le port 8888 :

- `GET /api/hotels/hotels` - Liste des hôtels
- `GET /api/hotels/hotels/{id}` - Détails d'un hôtel
- `GET /api/hotels/rooms` - Liste des chambres
- `GET /api/hotels/rooms/{id}` - Détails d'une chambre
- `GET /api/reservations` - Liste des réservations
- `GET /api/reservations/{id}` - Détails d'une réservation
- `POST /api/reservations` - Créer une réservation
- `PUT /api/reservations/{id}` - Mettre à jour une réservation
- `DELETE /api/reservations/{id}` - Supprimer une réservation

## Build pour production

```bash
npm run build
```

Les fichiers compilés seront dans le dossier `dist/hotel-reservation-frontend`.

