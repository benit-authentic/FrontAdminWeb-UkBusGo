# Digital Ticket Command Center

Interface d'administration pour la gestion des tickets de transport étudiants.

---

## Présentation

L'interface administrateur permet la supervision complète du système de tickets numériques. Elle centralise les données, offre des outils de suivi, de gestion et de configuration, et garantit la transparence et la fluidité du service. L'accès est réservé aux personnes autorisées (admin, analyste, modérateur).

## Fonctions principales attendues

1. **Authentification sécurisée**
   - Connexion via email + mot de passe
   - Gestion des rôles et permissions (admin, analyste, modérateur)
   - Déconnexion manuelle et automatique après inactivité
   - Journalisation des connexions admin (logs)

2. **Dashboard – Vue d’ensemble**
   - Nombre total d’étudiants enregistrés
   - Nombre total de tickets vendus (jour/semaine/mois)
   - Revenu généré
   - Nombre de validations du jour
   - Graphiques : évolution des ventes, heures de pointe, fréquence d’utilisation

3. **Gestion des utilisateurs (étudiants)**
   - Liste filtrable et triable des étudiants inscrits
   - Recherche, modification, désactivation, historique

4. **Gestion des chauffeurs**
   - Liste, suivi, détection de fraudes, désactivation

5. **Historique des transactions**
   - Liste, export CSV/Excel, filtres, recherche

6. **Historique des validations**
   - Liste chronologique, alertes, détails

7. **Statistiques avancées**
   - Moyennes, comparaisons, analyses, vues par ligne

8. **Paramètres système**
   - Tarifs, modes de paiement, fonctionnalités, durée de validité

9. **Gestion des comptes administrateurs**
   - Ajout, rôles, modification, suppression, historique d’actions

---

## Installation & Lancement

1. **Cloner le projet**
   ```sh
   git clone <YOUR_GIT_URL>
   cd digital-ticket-command-center
   ```
2. **Installer les dépendances**
   ```sh
   npm install
   ```
3. **Lancer le serveur de développement**
   ```sh
   npm run dev
   ```
4. **Accéder à l’application**
   - Ouvrir [http://localhost:5173](http://localhost:5173) dans votre navigateur

---

## Identifiants de test

- **Email** : `admin@admin.com`
- **Mot de passe** : `admin`

---

## Stack technique

- React + TypeScript
- Vite
- shadcn-ui
- react-router-dom
- lucide-react (icônes)
- tanstack/react-query

---

## Structure principale du projet

```
src/
 ├─ components/         # Composants UI (sidebar, header, layouts...)
 ├─ pages/              # Pages principales (Index, Login, NotFound...)
 │   └─ admin/          # Pages dédiées à l’espace admin (Dashboard, Students, Drivers...)
 ├─ lib/                # Fonctions utilitaires
 └─ App.tsx             # Configuration des routes
```

---

## Roadmap

- [x] Authentification admin basique
- [x] Navigation sidebar admin
- [x] Squelettes de toutes les pages admin
- [ ] Protection des routes admin
- [ ] Gestion réelle des données (API, base de données)
- [ ] Gestion avancée des rôles
- [ ] Statistiques et dashboards dynamiques

---

## Auteur

Projet initialisé par Bénit EDOUH-SEWA.