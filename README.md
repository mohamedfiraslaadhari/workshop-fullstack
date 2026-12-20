# workshop-fullstack

Application full-stack de gestion de produits : frontend React (Vite), backend Node.js / Express (API REST), avec tests unitaires, d'intégration et de bout en bout (E2E), et un quiz de validation.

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
│   ├── src/ (App.jsx, components/, hooks/, utils/, data/)
│   ├── tests/ (unit/, integration/)
│   └── e2e/ (parcours.spec.js)
└── README.md
```

## Quiz de validation

Le composant `Quiz.jsx` affiche 10 questions sur la gestion des événements en React. Il utilise `useState` pour mémoriser les réponses, `onChange` pour capter les choix et `onSubmit` pour calculer le score final. Il est testé dans `frontend/tests/unit/Quiz.test.jsx`.

Les questions (`frontend/src/data/quizQuestions.js`) ont été rédigées avec l'assistant IA à partir du corrigé fourni dans l'énoncé : ce ne sont pas les questions du QCM original du cours. Elles peuvent être remplacées en modifiant uniquement ce fichier.

## Écarts par rapport à l'énoncé

- Le bouton de chaque carte produit s'appelle « Ajouter au panier » (et non « Ajouter »), pour qu'il ne soit pas confondu avec le bouton du formulaire dans les tests.
- La configuration Vitest exclut le dossier `e2e` : ces tests sont lancés par Playwright.
- Le test d'intégration `ProductList` vérifie réellement les appels à `addProduct` et `deleteProduct`.
- Les tests E2E remettent les produits de départ avant chaque test, car le backend garde ses données en mémoire.
- La question 4 du quiz précise « avec React 16 et avant » : depuis React 17, `event.persist()` ne sert plus à rien.

## Utilisation d'un assistant IA

Ce projet a été réalisé avec l'aide de l'assistant IA Claude (Anthropic) : explications étape par étape, génération de code à partir de l'énoncé, rédaction des questions du quiz, correction d'erreurs. Le code a été lancé et vérifié par l'étudiant avec les tests ci-dessus.

Auteur : Mohamed Firas Laâdhari, Université Sesame.