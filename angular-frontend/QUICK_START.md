# Guide de démarrage rapide

## Installation

```bash
cd angular-frontend
npm install
```

## Démarrage

```bash
npm start
```

L'application sera accessible sur `http://localhost:4200`

## Prérequis Backend

Assurez-vous que les services suivants sont démarrés :

1. **Discovery Service (Eureka)** - Port 8761
2. **Gateway Service** - Port 8888
3. **Hotel Service** - Port 8081
4. **Reservation Service** - Port configuré

## Authentification

Pour l'instant, l'authentification est simplifiée :
- N'importe quel nom d'utilisateur avec un mot de passe non vide fonctionne
- En production, cela devrait être remplacé par une authentification réelle avec le backend

## Structure des endpoints

Tous les appels API passent par le Gateway sur le port 8888 :

- Hôtels : `http://localhost:8888/api/hotels/...`
- Réservations : `http://localhost:8888/api/reservations/...`

## Notes importantes

- Les dates sont envoyées au format ISO (YYYY-MM-DD)
- Les statuts des chambres et réservations utilisent les enums définis dans le backend
- Le frontend filtre automatiquement les chambres disponibles lors de la création d'une réservation

