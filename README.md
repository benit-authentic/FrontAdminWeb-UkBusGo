# Admin FrontBus

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=20232A)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

Interface web d'administration du prototype de billetterie universitaire UK Bus GO. J'ai imaginé et développé seul ce projet, puis je l'ai présenté à l'Université de Kara. Il n'a pas été adopté, déployé ni utilisé par l'Université, et je n'ai pas reçu de retour officiel à ce jour. Ce dépôt contient uniquement l'application d'administration ; l'API et l'application mobile sont maintenues dans des dépôts séparés.

## Fonctionnalités

L'application propose une connexion administrateur et des pages de suivi pour :

- le tableau de bord et les statistiques ;
- les étudiants et les chauffeurs ;
- les transactions et les validations de tickets ;
- les comptes administrateurs, les notifications et les paramètres.

Les données sont récupérées depuis l'API backend.

## Technologies

- React 18 et TypeScript
- Vite
- Tailwind CSS et composants Radix UI
- React Router et TanStack Query
- Axios et Recharts

## Prérequis

- Node.js 18 ou plus récent
- npm
- L'API backend en cours d'exécution ou accessible depuis l'application

## Installation locale

```powershell
git clone https://github.com/benit-authentic/FrontAdminWeb-UkBus.git
Set-Location FrontAdminWeb-UkBus
npm ci
Copy-Item .env.example .env
npm run dev
```

Le serveur Vite affiche l'adresse locale, généralement `http://localhost:5173`.

Avec macOS, Linux ou Git Bash, remplacez `Copy-Item .env.example .env` par :

```bash
cp .env.example .env
```

## Configuration de l'API

Le fichier `.env.example` définit l'URL de base de l'API locale :

```env
VITE_API_URL=http://localhost:5001/api
```

Adaptez cette valeur si le backend utilise un autre hôte ou port. Pour un déploiement, configurez `VITE_API_URL` avec l'URL HTTPS de l'API et autorisez l'origine de l'application dans la configuration CORS du backend. Les variables `VITE_*` sont intégrées au code client : n'y placez jamais de secrets.

Pour le backend local, la documentation Swagger est disponible sur `http://localhost:5001/api/docs`.

## Commandes

```bash
npm run dev       # Démarrer le serveur de développement
npm run lint      # Exécuter ESLint
npm run build     # Générer le build de production dans dist/
npm run preview   # Prévisualiser le build
```

## Authentification

La connexion utilise l'API backend et un jeton JWT. L'application conserve actuellement le jeton dans le `localStorage` du navigateur ; cette valeur est accessible au JavaScript exécuté dans la page.

## Dépôts associés

- [Backend Back-UkBus](https://github.com/benit-authentic/Back-UkBus) — API Node.js, Express et MongoDB
- [Application mobile FrontMobile-UkBus](https://github.com/benit-authentic/FrontMobile-UkBus) — Flutter

## Licence

Ce projet est distribué sous licence MIT. Voir [LICENSE](./LICENSE).
