# workshop-fullstack

Application full-stack de gestion de produits : frontend React (Vite), backend Node.js / Express (API REST), avec tests unitaires, d'intégration et de bout en bout (E2E).

## Prérequis

- Node.js et npm
- Git

## Installation

```bash
cd backend
npm install
cd ../frontend
npm install
npx playwright install chromium
```

## Lancer l'application

Il faut deux fenêtres de terminal.

**Fenêtre 1 : backend** (http://localhost:4000)

```bash
cd backend
npm run dev
```

**Fenêtre 2 : frontend** (http://localhost:5173)

```bash
cd frontend
npm run dev
```

## Lancer les tests

| Type de test | Dossier | Commande |
|---|---|---|
| Unitaires + intégration backend (Jest, Supertest) | `backend` | `npm test` |
| Couverture du backend | `backend` | `npm run test:coverage` |
| Unitaires + intégration frontend (Vitest, Testing Library) | `frontend` | `npm test` |
| E2E (Playwright) | `frontend` | `npx playwright test` |

Les tests E2E démarrent eux-mêmes le backend et le frontend, et remettent les données de départ avant chaque test.

## Structure du projet

```
workshop-fullstack/
├── backend/
│   ├── src/ (app.js, server.js, routes/, controllers/, data/)
│   └── tests/ (unit/, integration/)
├── frontend/
│   ├── src/ (App.jsx, components/, hooks/, utils/)
│   ├── tests/ (unit/, integration/)
│   └── e2e/ (parcours.spec.js)
└── README.md
```

## Écarts par rapport à l'énoncé

- Le bouton de chaque carte produit s'appelle « Ajouter au panier » (et non « Ajouter »), pour qu'il ne soit pas confondu avec le bouton du formulaire dans les tests.
- La configuration Vitest exclut le dossier `e2e` : ces tests sont lancés par Playwright.
- Le test d'intégration `ProductList` vérifie réellement les appels à `addProduct` et `deleteProduct`.
- Les tests E2E remettent les produits de départ avant chaque test, car le backend garde ses données en mémoire.

## Utilisation d'un assistant IA

Ce projet a été réalisé avec l'aide de l'assistant IA Claude (Anthropic) : explications étape par étape, génération de code à partir de l'énoncé, correction d'erreurs. Le code a été lancé et vérifié par l'étudiant avec les tests ci-dessus.

Auteur : Mohamed Firas Laâdhari, Université Sesame.