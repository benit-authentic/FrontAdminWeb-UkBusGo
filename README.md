# Admin FrontBus 🚌

> **Interface d'administration moderne pour la plateforme de billetterie universitaire FrontBus**

Application web React + TypeScript professionnelle avec design system complet (shadcn/ui) pour l'administration du système de tickets numériques universitaires. Interface intuitive avec dashboard analytique, gestion des utilisateurs, transactions en temps réel et visualisations graphiques avancées.

[![React](https://img.shields.io/badge/React-18.3.1-blue?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4.1-646CFF?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.11-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

---

## 🎯 Vue d'ensemble

**Admin FrontBus** est l'interface d'administration complète du système de billetterie numérique UKBusGO. Elle centralise la supervision, la gestion et l'analyse de toutes les opérations de transport universitaire.

### Fonctionnalités implémentées ✅

#### 🔐 Système d'authentification sécurisé
- Connexion admin via téléphone (+228) et mot de passe
- JWT tokens avec stockage sécurisé (localStorage)
- Vérification de statut serveur en temps réel
- Protection des routes administratives
- Session persistante avec gestion automatique des tokens

#### 📊 Dashboard analytique interactif
- **KPIs en temps réel** : Étudiants actifs, tickets vendus, revenus, validations
- **Graphiques Recharts** :
  - Évolution hebdomadaire des ventes (AreaChart)
  - Heures de pointe de validations (BarChart)
  - Répartition des moyens de paiement (PieChart)
- **Transactions récentes** avec statut en direct
- **StatCards** personnalisables avec variantes de couleur

#### 👥 Gestion complète des utilisateurs

**Page Étudiants**
- Liste complète avec données API backend
- Recherche multi-critères (nom, prénom, ID étudiant, téléphone)
- Filtres par statut (Actif/Inactif)
- Table responsive avec actions :
  - Voir le profil détaillé
  - Modifier les informations
  - Désactiver/Activer le compte
- Badges de statut dynamiques
- Export de données (prévu)

**Page Chauffeurs**
- Liste des chauffeurs avec informations de licence
- Suivi des validations effectuées
- Gestion des accès et permissions
- Détection d'anomalies (prévu)

#### 💳 Gestion des transactions
- Historique complet avec table filtrable
- Recherche par étudiant ou date
- Filtres par méthode de paiement (Flooz/Mixx)
- Export CSV pour comptabilité
- Affichage du montant et statut

#### ✅ Historique des validations
- Suivi chronologique des validations de tickets
- Filtrage par ligne et chauffeur
- Détection d'anomalies (prévu)
- Statistiques de fréquentation

#### 📈 Statistiques avancées
- Analyses et comparaisons temporelles
- Visualisations graphiques interactives
- Tendances et prévisions
- Performances par ligne

#### ⚙️ Paramètres système
- Configuration générale
- Gestion des rôles administrateurs
- Notifications système
- Préférences d'interface

---

## 🛠️ Stack technique

### Frontend Core
```json
{
  "react": "18.3.1",           // Framework UI
  "typescript": "5.5.3",        // Type safety
  "vite": "5.4.1",             // Build tool ultra-rapide
  "react-router-dom": "6.26.2" // Routing
}
```

### UI Components & Design
```json
{
  "tailwindcss": "3.4.11",          // Utility-first CSS
  "@radix-ui/*": "latest",          // 40+ composants accessibles
  "shadcn/ui": "custom",            // Design system
  "lucide-react": "0.462.0",        // 1000+ icônes
  "class-variance-authority": "0.7.1", // Variants de composants
  "tailwind-merge": "2.5.2"         // Fusion intelligente de classes
}
```

### Data Management
```json
{
  "@tanstack/react-query": "5.56.2", // Server state & cache
  "axios": "1.10.0",                  // HTTP client
  "recharts": "3.0.2",                // Graphiques & visualisations
  "date-fns": "3.6.0"                 // Manipulation de dates
}
```

### Forms & Validation
```json
{
  "react-hook-form": "7.53.0",    // Gestion de formulaires
  "zod": "3.23.8",                // Validation de schémas
  "@hookform/resolvers": "3.9.0"  // Intégration RHF + Zod
}
```

### Dev Tools
```json
{
  "eslint": "9.9.0",              // Linting
  "typescript-eslint": "8.0.1",   // TypeScript linting
  "autoprefixer": "10.4.20",      // CSS compatibility
  "bun": "latest"                 // Package manager rapide
}
```

---

## 📁 Architecture du projet

```
admin_frontbus/
├── src/
│   ├── components/              # Composants UI
│   │   ├── ui/                  # shadcn/ui (48 composants)
│   │   │   ├── button.tsx       # Bouton avec variantes
│   │   │   ├── card.tsx         # Cards
│   │   │   ├── table.tsx        # Tables responsives
│   │   │   ├── badge.tsx        # Badges de statut
│   │   │   ├── dialog.tsx       # Modales
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── sidebar.tsx      # Navigation latérale
│   │   │   └── ... (45+ autres)
│   │   ├── AdminLayout.tsx      # Layout principal avec sidebar
│   │   ├── AdminSidebar.tsx     # Menu navigation
│   │   ├── AdminHeader.tsx      # Header avec profil
│   │   └── StatCard.tsx         # Card de statistiques
│   │
│   ├── pages/                   # Pages de l'application
│   │   ├── Index.tsx            # Page d'accueil
│   │   ├── Login.tsx            # Authentification admin
│   │   ├── NotFound.tsx         # 404
│   │   ├── UsersAdminPage.tsx   # Gestion utilisateurs
│   │   └── admin/               # Pages admin
│   │       ├── Dashboard.tsx    # ✅ Dashboard avec graphiques
│   │       ├── Students.tsx     # ✅ Gestion étudiants
│   │       ├── Drivers.tsx      # ✅ Gestion chauffeurs
│   │       ├── Transactions.tsx # ✅ Historique transactions
│   │       ├── Validations.tsx  # ✅ Historique validations
│   │       ├── Statistics.tsx   # ✅ Stats avancées
│   │       ├── Settings.tsx     # ✅ Paramètres
│   │       ├── Admins.tsx       # ✅ Gestion admins
│   │       └── Notifications.tsx # ✅ Notifications
│   │
│   ├── services/                # Services API
│   │   ├── authService.ts       # Authentification (JWT)
│   │   └── userService.ts       # CRUD utilisateurs
│   │
│   ├── hooks/                   # Custom hooks
│   │   ├── use-mobile.tsx       # Détection mobile
│   │   └── use-toast.ts         # Notifications toast
│   │
│   ├── types/                   # Types TypeScript
│   │   └── user.ts              # Interface User
│   │
│   ├── lib/                     # Utilitaires
│   │   └── utils.ts             # Helper functions (cn, etc.)
│   │
│   ├── App.tsx                  # Configuration routes
│   └── main.tsx                 # Point d'entrée
│
├── public/                      # Assets statiques
│   └── logouk.png              # Logo UKBusGO
│
├── components.json              # Config shadcn/ui
├── tailwind.config.ts           # Config Tailwind + thème
├── vite.config.ts               # Config Vite
├── tsconfig.json                # Config TypeScript
├── eslint.config.js             # Config ESLint
└── package.json                 # Dépendances
```

---

## 🚀 Installation & Lancement

### Prérequis
- **Node.js** >= 18.x
- **npm** ou **bun** (recommandé pour la vitesse)
- **Backend API** en cours d'exécution → voir `/backuk`

### Installation

```bash
# 1. Cloner le repository
git clone https://github.com/benit-authentic/UK.git
cd UK/admin_frontbus

# 2. Installer les dépendances
npm install
# ou avec bun (plus rapide)
bun install

# 3. Configurer l'environnement
# Créer un fichier .env à la racine
echo "VITE_API_URL=http://localhost:5000" > .env

# 4. Lancer le serveur de développement
npm run dev
# ou
bun run dev

# ✅ Application disponible sur http://localhost:5173
```

### Scripts disponibles

```bash
# Développement
npm run dev              # Serveur dev avec HMR
npm run dev --host       # Accessible depuis le réseau

# Build
npm run build            # Build production optimisé
npm run build:dev        # Build dev avec source maps
npm run preview          # Prévisualiser le build

# Qualité du code
npm run lint             # Linter le code
npx tsc --noEmit         # Vérifier les types
```

---

## 🔌 Configuration API

### Variables d'environnement

Créer `.env` à la racine :

```env
# URL de l'API backend
VITE_API_URL=http://localhost:5000

# Autres variables (optionnel)
VITE_APP_NAME=UKBusGO Admin
VITE_ENABLE_DEBUG=false
```

### Endpoints API utilisés

| Méthode | Endpoint | Description | Status |
|---------|----------|-------------|--------|
| `POST` | `/api/admins/login` | Authentification admin | ✅ |
| `GET` | `/api/health` | Vérification serveur | ✅ |
| `GET` | `/api/admins/students` | Liste étudiants | ✅ |
| `GET` | `/api/admins/drivers` | Liste chauffeurs | ✅ |
| `GET` | `/api/users/` | Liste utilisateurs | ✅ |
| `GET` | `/api/transactions` | Historique transactions | 🚧 |
| `GET` | `/api/validations` | Historique validations | 🚧 |
| `GET` | `/api/stats` | Statistiques globales | 🚧 |

**Documentation complète** : [http://localhost:5000/api-docs](http://localhost:5000/api-docs) (Swagger)

---

## 🎨 Système de design

### Thème et couleurs

Le projet utilise un système de couleurs personnalisé avec Tailwind CSS :

```typescript
// tailwind.config.ts
colors: {
  // Couleurs de base
  primary: "hsl(var(--primary))",      // Bleu principal
  secondary: "hsl(var(--secondary))",  // Gris secondaire
  
  // Couleurs sémantiques
  success: "hsl(var(--success))",      // Vert (actions réussies)
  warning: "hsl(var(--warning))",      // Orange (alertes)
  destructive: "hsl(var(--destructive))", // Rouge (erreurs)
  financial: "hsl(var(--financial))",  // Jaune/Or (finance)
  
  // Admin background
  "admin-bg": "hsl(var(--admin-bg))",  // Fond admin personnalisé
}
```

### Composants UI shadcn/ui

**48 composants** préconfigurés et personnalisables :

- **Layout** : Sidebar, Card, Tabs, Accordion
- **Formulaires** : Input, Select, Checkbox, RadioGroup, Switch
- **Navigation** : Button, DropdownMenu, NavigationMenu, Breadcrumb
- **Feedback** : Toast, Alert, Badge, Progress
- **Overlays** : Dialog, Sheet, Popover, HoverCard
- **Data** : Table, Calendar, Chart
- **Et plus** : Avatar, Carousel, Command, Pagination, Tooltip...

### Variantes de composants

```typescript
// Exemple : StatCard avec variantes
<StatCard
  title="Revenus du jour"
  value="45 780 F"
  icon={Wallet}
  variant="financial"  // success | warning | destructive | financial
  trend={{ value: 12, label: "+12% vs hier" }}
/>
```

---

## 🔐 Authentification

### Flux d'authentification

```typescript
// 1. Login avec téléphone + mot de passe
const result = await loginAdmin("+22891234567", "password");

// 2. Stockage du token JWT
localStorage.setItem("adminToken", result.data.accessToken);
localStorage.setItem("adminData", JSON.stringify(result.data.admin));
localStorage.setItem("isAdminAuthenticated", "true");

// 3. Redirection vers /admin
navigate("/admin");

// 4. Protection des routes (AdminLayout)
// Toutes les routes /admin/* sont protégées
```

### Identifiants de test

```
📧 Téléphone : +228 91 23 45 67
🔑 Mot de passe : admin123

⚠️ À changer en production !
```

---

## 📊 Features détaillées

### Dashboard

**Statistiques en temps réel**
- 👥 Étudiants actifs : `1,234`
- 🎫 Tickets vendus : `2,456`
- 💰 Revenus générés : `245,600 F`
- ✅ Validations : `2,203`

**Graphiques interactifs (Recharts)**
```typescript
// AreaChart : Évolution des ventes
<AreaChart data={salesData} />

// BarChart : Heures de pointe
<BarChart data={hourlyData} />

// PieChart : Moyens de paiement
<PieChart data={paymentMethodsData} />
```

### Gestion des étudiants

**Features implémentées**
- ✅ Liste complète depuis API
- ✅ Recherche multi-critères
- ✅ Filtres par statut
- ✅ Actions par ligne (Voir/Modifier/Désactiver)
- ✅ Badges de statut colorés
- 🚧 Export CSV/Excel
- 🚧 Modification en masse

```typescript
// Exemple de données étudiants
interface Student {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  studentId: string;
  phone: string;
  balance: number;
  isActive: boolean;
  createdAt: string;
}
```

---

## 🎯 Conventions de code

### TypeScript

```typescript
// ✅ Bonnes pratiques
interface User {
  id: string;
  name: string;
  role: "admin" | "student" | "driver";
}

// ✅ Types explicites
const fetchUsers = async (): Promise<User[]> => {
  // ...
};

// ❌ Éviter les any
const data: any = await api.get(); // Non !
const data: User[] = await api.get(); // Oui !
```

### React Components

```tsx
// ✅ Composants fonctionnels avec types
interface ButtonProps {
  variant?: "default" | "outline";
  children: React.ReactNode;
  onClick?: () => void;
}

export function Button({ variant = "default", children, onClick }: ButtonProps) {
  return <button onClick={onClick}>{children}</button>;
}

// ✅ Custom hooks
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  // ...
  return { user, login, logout };
}
```

### Styling avec Tailwind

```tsx
// ✅ Utiliser cn() pour fusionner les classes
import { cn } from "@/lib/utils";

<div className={cn(
  "base-classes",
  variant === "success" && "text-success",
  className
)} />

// ✅ Variantes avec CVA
import { cva } from "class-variance-authority";

const buttonVariants = cva("base", {
  variants: {
    variant: {
      default: "bg-primary",
      destructive: "bg-destructive",
    }
  }
});
```

---

## 🗺️ Roadmap

### ✅ Phase 1 - MVP (Complété)
- [x] Architecture du projet
- [x] Configuration Vite + TypeScript
- [x] Integration shadcn/ui (48 composants)
- [x] Système de routing
- [x] Authentification JWT
- [x] AdminLayout avec sidebar
- [x] Dashboard avec graphiques
- [x] Page étudiants fonctionnelle
- [x] Page chauffeurs
- [x] Page transactions
- [x] Services API (auth, users)

### 🚧 Phase 2 - API Integration (En cours)
- [ ] Protection des routes avec middleware
- [ ] Gestion d'erreurs globale
- [ ] Refresh token automatique
- [ ] Intercepteurs Axios
- [x] CRUD étudiants complet
- [ ] CRUD chauffeurs complet
- [ ] API transactions réelles
- [ ] API validations réelles
- [ ] API statistiques réelles

### 📋 Phase 3 - Features avancées
- [ ] Export CSV/Excel
- [ ] Filtres avancés avec facettes
- [ ] Pagination serveur
- [ ] Recherche avec debounce
- [ ] Gestion des permissions (RBAC)
- [ ] Notifications temps réel (WebSocket)
- [ ] Upload d'images (profils)
- [ ] Mode sombre complet
- [ ] PWA (offline mode)

### 🚀 Phase 4 - Production
- [ ] Tests unitaires (Vitest)
- [ ] Tests E2E (Playwright)
- [ ] CI/CD (GitHub Actions)
- [ ] Monitoring (Sentry)
- [ ] Analytics
- [ ] Documentation Storybook
- [ ] Déploiement (Vercel/Netlify)
- [ ] Optimisation performances
- [ ] SEO et métadonnées

---

## 🧪 Tests & Qualité

### Linting

```bash
# Vérifier le code
npm run lint

# Fixer automatiquement
npm run lint -- --fix
```

### Type checking

```bash
# Vérifier les types TypeScript
npx tsc --noEmit

# Mode watch
npx tsc --noEmit --watch
```

### Bonnes pratiques

- ✅ **Code propre** : Noms explicites, fonctions courtes
- ✅ **Composants réutilisables** : DRY principle
- ✅ **Performance** : Lazy loading, mémoization
- ✅ **Accessibilité** : ARIA labels, keyboard navigation
- ✅ **Responsive** : Mobile-first design
- ✅ **SEO** : Métadonnées appropriées

---

## ❓ FAQ & Dépannage

### ❌ Erreur : Cannot connect to backend

```bash
# Vérifier que le backend est lancé
cd backuk
npm run dev

# Vérifier la variable d'environnement
cat .env
# VITE_API_URL=http://localhost:5000 ✅
```

### ❌ Erreur 401 Unauthorized

```typescript
// Vérifier que le token est valide
const token = localStorage.getItem("adminToken");
console.log("Token:", token);

// Re-login si nécessaire
localStorage.clear();
// Retourner à /login
```

### ❌ Erreur de build

```bash
# Nettoyer et réinstaller
rm -rf node_modules package-lock.json
npm install

# ou avec bun
rm -rf node_modules bun.lockb
bun install

# Vérifier la version de Node
node -v  # >= 18.x requis
```

### ❌ Les graphiques ne s'affichent pas

```typescript
// Vérifier que recharts est installé
npm list recharts

// Réinstaller si nécessaire
npm install recharts@3.0.2
```

### 💡 Mode développement lent

```bash
# Utiliser bun au lieu de npm (plus rapide)
npm install -g bun
bun install
bun run dev
```

---

## 📚 Ressources

### Documentation
- [React 18](https://react.dev/) - Framework UI
- [TypeScript](https://www.typescriptlang.org/docs/) - Typage
- [Vite](https://vitejs.dev/) - Build tool
- [Tailwind CSS](https://tailwindcss.com/docs) - Styling
- [shadcn/ui](https://ui.shadcn.com/) - Composants
- [TanStack Query](https://tanstack.com/query/latest) - Data fetching
- [Recharts](https://recharts.org/) - Graphiques
- [React Router](https://reactrouter.com/) - Routing

### Outils utiles
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) - VSCode extension
- [ES7+ React snippets](https://marketplace.visualstudio.com/items?itemName=dsznajder.es7-react-js-snippets) - Snippets
- [Pretty TypeScript Errors](https://marketplace.visualstudio.com/items?itemName=yoavbls.pretty-ts-errors) - Erreurs lisibles

---

## 🔗 Liens du projet

- **Backend API** : [`/backuk`](../backuk) - Node.js + Express + MongoDB
- **App Mobile** : [`/frontbus`](../frontbus) - Flutter (étudiants/chauffeurs)
- **API Docs** : [http://localhost:5000/api-docs](http://localhost:5000/api-docs)
- **GitHub** : [github.com/benit-authentic/UK](https://github.com/benit-authentic/UK)

---

## 📝 Contribuer

Les contributions sont les bienvenues ! 🎉

```bash
# 1. Fork le projet
# 2. Créer une branche
git checkout -b feature/AmazingFeature

# 3. Commit les changements
git commit -m '✨ Add AmazingFeature'

# 4. Push vers la branche
git push origin feature/AmazingFeature

# 5. Ouvrir une Pull Request
```

### Guidelines
- Suivre les conventions de code existantes
- Ajouter des types TypeScript
- Tester les changements localement
- Documenter les nouvelles features
- Mettre à jour le README si nécessaire

---

## 📄 Licence

Ce projet est sous licence **MIT** - voir le fichier [LICENSE](./LICENSE) pour plus de détails.

### En résumé
- ✅ Libre d'utiliser, modifier et distribuer
- ✅ Usage commercial autorisé  
- ✅ Aucune garantie fournie
- ⚠️ Obligation de conserver le copyright

---

## 👨‍💻 Auteur

**Bénit EDOUH-SEWA**  
*Développeur Full-Stack Web & Mobile*

- 🌐 GitHub: [@benit-authentic](https://github.com/benit-authentic)  
- 💼 LinkedIn: [Bénit EDOUH-SEWA](https://linkedin.com/in/bénit-edouh-sewa-797b14268)  
- 📧 Email: [benitedouhsewa@gmail.com](mailto:benitedouhsewa@gmail.com)

---

<div align="center">

**© 2025 • BBA - Bénit Boss Authentic**

*Made with ❤️ using React + TypeScript + Vite*

</div>


---

## ✨ Fonctionnalités principales

### 🔐 Authentification & Sécurité
- Connexion sécurisée via email/mot de passe avec JWT
- Gestion des rôles et permissions (Admin, Analyste, Modérateur)
- Protection des routes sensibles
- Session automatique avec déconnexion après inactivité
- Logs d'audit des actions administrateurs

### 📊 Dashboard Temps Réel
- Vue d'ensemble avec KPIs clés (étudiants, tickets, revenus, validations)
- Graphiques interactifs avec Recharts (évolution des ventes, heures de pointe)
- Statistiques en temps réel et tendances

### 👥 Gestion des Utilisateurs
- **Étudiants** : Liste, filtres, profils détaillés, historique, activation/désactivation
- **Chauffeurs** : Suivi des validations, détection d'anomalies, gestion des accès
- Export des données (CSV/Excel)

### 💳 Transactions & Validations
- Historique complet des transactions avec statuts
- Suivi des validations de tickets par ligne et chauffeur
- Filtres avancés et export comptable
- Alertes en cas d'anomalies

### 📈 Statistiques Avancées
- Analyses comparatives (jour/semaine/mois/année)
- Performances par ligne de transport
- Prévisions basées sur l'historique

### ⚙️ Paramètres & Configuration
- Gestion des tarifs et moyens de paiement (FedaPay)
- Configuration des durées de validité
- Gestion des comptes administrateurs

---

## 🚀 Installation & Lancement

### Prérequis
- Node.js >= 18.x
- npm ou bun
- Backend API en cours d'exécution (voir `/backuk`)

### Installation

1. **Cloner le repository**
   ```bash
   git clone https://github.com/benit-authentic/UK.git
   cd UK/admin_frontbus
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   # ou
   bun install
   ```

3. **Configuration de l'environnement**
   
   Créer un fichier `.env` à la racine avec les variables nécessaires :
   ```env
   VITE_API_BASE_URL=http://localhost:3000/api
   ```

4. **Lancer le serveur de développement**
   ```bash
   npm run dev
   # ou
   bun run dev
   ```

5. **Accéder à l'application**
   
   Ouvrir [http://localhost:5173](http://localhost:5173) dans votre navigateur

### Build de production

```bash
npm run build
npm run preview
```

---

## 📜 Scripts disponibles

```bash
# Démarrer le serveur de développement
npm run dev

# Build de production
npm run build

# Build de développement (avec source maps)
npm run build:dev

# Prévisualiser le build de production
npm run preview

# Linter le code
npm run lint
```

---

## 🔌 Configuration de l'API

L'application communique avec le backend via l'API REST. Assurez-vous que le backend est en cours d'exécution.

### Variables d'environnement

Créer un fichier `.env` à la racine avec :

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

### Endpoints principaux utilisés

- `POST /auth/admin/login` - Authentification admin
- `GET /users` - Liste des étudiants
- `GET /drivers` - Liste des chauffeurs  
- `GET /transactions` - Historique des transactions
- `GET /validations` - Historique des validations
- `GET /stats` - Statistiques globales

Voir la [documentation Swagger](http://localhost:3000/api-docs) pour la liste complète.

---

## 🔐 Identifiants de test

Pour tester l'application en mode développement :

- **Email** : `admin@admin.com`
- **Mot de passe** : `admin`

⚠️ **Important** : Changez ces identifiants en production !

---

## 🛠️ Stack technique

### Frontend
- **React 18** + **TypeScript** - Framework UI avec typage strict
- **Vite** - Build tool ultra-rapide
- **Tailwind CSS** - Styling utility-first
- **shadcn/ui** - Composants UI accessibles et customisables
- **React Router DOM** - Navigation et routing
- **TanStack Query** - Gestion des états serveur et cache
- **Recharts** - Bibliothèque de graphiques
- **Axios** - Client HTTP
- **React Hook Form** + **Zod** - Gestion et validation des formulaires
- **Lucide React** - Icônes modernes
- **date-fns** - Manipulation des dates

### Outils de développement
- **ESLint** - Linting du code
- **TypeScript** - Type checking
- **Bun** - Package manager alternatif rapide

---

## 📁 Structure du projet

```
admin_frontbus/
├── src/
│   ├── components/           # Composants UI réutilisables
│   │   ├── ui/              # Composants shadcn/ui
│   │   ├── layout/          # Layout (Sidebar, Header, etc.)
│   │   └── shared/          # Composants partagés
│   ├── pages/               # Pages de l'application
│   │   ├── admin/           # Pages d'administration
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Students.tsx
│   │   │   ├── Drivers.tsx
│   │   │   ├── Transactions.tsx
│   │   │   ├── Validations.tsx
│   │   │   ├── Statistics.tsx
│   │   │   └── Settings.tsx
│   │   ├── Login.tsx        # Page de connexion
│   │   └── NotFound.tsx     # Page 404
│   ├── services/            # Services API (axios)
│   ├── hooks/               # Custom React hooks
│   ├── context/             # Context providers (Auth, Theme)
│   ├── types/               # Définitions TypeScript
│   ├── lib/                 # Utilitaires et helpers
│   ├── App.tsx              # Configuration des routes
│   └── main.tsx             # Point d'entrée
├── public/                  # Assets statiques
├── components.json          # Configuration shadcn/ui
├── tailwind.config.ts       # Configuration Tailwind
├── vite.config.ts           # Configuration Vite
└── package.json
```

---

## 🎨 Conventions de code

### TypeScript
- Types stricts activés
- Interfaces pour les objets complexes
- Éviter les `any`, privilégier `unknown` si nécessaire

### React
- Composants fonctionnels avec hooks
- Props typées avec TypeScript
- Custom hooks pour la logique réutilisable

### Styling
- Tailwind CSS pour tous les styles
- Composants shadcn/ui pour l'UI
- Classes utilitaires avec `cn()` (clsx + tailwind-merge)

### API
- TanStack Query pour la gestion du cache
- Axios pour les requêtes HTTP
- Gestion d'erreurs centralisée

---

## 🧪 Tests & Qualité

```bash
# Linting
npm run lint

# Type checking
tsc --noEmit
```

### Bonnes pratiques
- Code propre et lisible
- Noms de variables explicites
- Commentaires pour la logique complexe
- Composants réutilisables et modulaires
- Performance optimisée (lazy loading, mémoization)

---

## 🗺️ Roadmap

### Phase 1 - MVP ✅
- [x] Authentification admin basique
- [x] Navigation sidebar admin
- [x] Squelettes de toutes les pages admin
- [x] Configuration UI avec shadcn/ui

### Phase 2 - Intégration API 🚧
- [ ] Protection des routes admin avec JWT
- [ ] Connexion complète à l'API backend
- [ ] Gestion CRUD des utilisateurs (étudiants/chauffeurs)
- [ ] Affichage des transactions en temps réel
- [ ] Historique des validations

### Phase 3 - Statistiques & Analytics 📊
- [ ] Dashboard dynamique avec graphiques
- [ ] Export CSV/Excel des données
- [ ] Statistiques avancées par ligne
- [ ] Rapports personnalisés

### Phase 4 - Fonctionnalités avancées 🚀
- [ ] Gestion avancée des rôles et permissions
- [ ] Notifications temps réel (WebSocket)
- [ ] Système d'alertes et de fraudes
- [ ] Mode sombre complet
- [ ] PWA et mode offline
- [ ] Tests unitaires et e2e
- [ ] CI/CD avec GitHub Actions
- [ ] Déploiement sur Vercel/Netlify

---

## 📸 Captures d'écran

_À venir : captures d'écran de l'interface_

---

## 🔗 Liens utiles

- **Backend API** : `/backuk` - API Node.js + Express + MongoDB
- **App Mobile** : `/frontbus` - Application Flutter pour étudiants/chauffeurs
- **Documentation API** : `http://localhost:3000/api-docs` (Swagger)

---

## ❓ FAQ & Dépannage

### L'application ne se connecte pas au backend
- Vérifiez que le backend est en cours d'exécution sur `http://localhost:3000`
- Vérifiez le fichier `.env` et la variable `VITE_API_BASE_URL`
- Vérifiez les CORS dans le backend

### Erreur 401 lors de la connexion
- Vérifiez que les identifiants sont corrects
- Assurez-vous que le compte admin existe dans la base de données
- Vérifiez la configuration JWT dans le backend

### Les graphiques ne s'affichent pas
- Vérifiez que les données sont disponibles dans l'API
- Ouvrez la console du navigateur pour voir les erreurs
- Vérifiez que Recharts est correctement installé

### Problèmes de build
```bash
# Nettoyer les dépendances et réinstaller
rm -rf node_modules package-lock.json
npm install

# ou avec bun
rm -rf node_modules bun.lockb
bun install
```

---

## 📝 Contribuer

Les contributions sont les bienvenues ! Consultez le [guide de contribution](../CONTRIBUTING.md) pour plus d'informations.

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

---

## 📄 Licence

Ce projet fait partie du système FrontBus.

---

## 👨‍💻 Auteur

**Bénit EDOUH-SEWA**  
- GitHub: [@benit-authentic](https://github.com/benit-authentic)  
- LinkedIn: [Bénit EDOUH-SEWA](https://linkedin.com/in/bénit-edouh-sewa-797b14268)  
- Email: [benitedouhsewa@gmail.com](mailto:benitedouhsewa@gmail.com)

---

**© 2025 • BBA - Bénit Boss Authentic**  
*Développeur Full-Stack Web & Mobile*
