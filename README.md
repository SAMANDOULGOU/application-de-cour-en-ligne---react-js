# Application de Gestion de Cours en Ligne

Une application React moderne pour la gestion de cours en ligne, développée avec Material-UI et les hooks fondamentaux de React.

## 🎯 Objectifs du Projet

Cette application a été conçue pour mettre en pratique les hooks fondamentaux de React (useState, useEffect, useContext) tout en créant une interface élégante avec Material-UI.

## ✨ Fonctionnalités

### Authentification
- **Connexion et inscription** avec validation des formulaires
- **Gestion des sessions** avec localStorage
- **Compte de démonstration** : `demo@example.com` / `123456`

### Gestion des Cours
- **Catalogue complet** avec 8 cours de démonstration
- **Filtrage par catégorie** : Frontend, Backend, Design, Data Science
- **Recherche textuelle** dans les titres, descriptions et instructeurs
- **Tri** par titre, catégorie, niveau ou durée
- **Suivi des cours** avec système de favoris

### Interface Utilisateur
- **Design responsive** adapté mobile et desktop
- **Thème clair/sombre** avec basculement dynamique
- **Navigation intuitive** avec Navbar et Sidebar
- **Animations et transitions** fluides

### Pages Principales
- **Tableau de bord** : Statistiques et progression
- **Catalogue des cours** : Liste complète avec filtres
- **Mes cours suivis** : Cours marqués comme favoris
- **Profil utilisateur** : Informations personnelles et réalisations
- **Paramètres** : Configuration de l'application

## 🛠️ Technologies Utilisées

- **React 19** avec hooks (useState, useEffect, useContext)
- **Material-UI (MUI)** pour l'interface utilisateur
- **React Router** pour la navigation
- **Vite** comme bundler
- **pnpm** pour la gestion des dépendances

## 📁 Structure du Projet

```
src/
├── components/
│   ├── auth/           # Composants d'authentification
│   ├── courses/        # Composants de gestion des cours
│   └── layout/         # Composants de mise en page
├── contexts/           # Contexts React (Auth, Theme)
├── data/              # Données de démonstration
├── pages/             # Pages principales
├── App.jsx            # Composant principal
└── main.jsx           # Point d'entrée
```

## 🚀 Installation et Démarrage

1. **Installer les dépendances** :
   ```bash
   cd cours-en-ligne
   pnpm install
   ```

2. **Démarrer le serveur de développement** :
   ```bash
   pnpm run dev
   ```

3. **Ouvrir l'application** :
   Naviguer vers `http://localhost:5173`

## 🎨 Hooks Utilisés

### useState
- Gestion des formulaires d'authentification
- États des filtres et recherche
- Contrôle de l'interface (sidebar mobile, édition profil)

### useEffect
- Chargement des données au montage des composants
- Filtrage et tri des cours en temps réel
- Sauvegarde automatique des préférences

### useContext
- **AuthContext** : Gestion globale de l'authentification
- **ThemeContext** : Basculement thème clair/sombre

## 📱 Fonctionnalités Détaillées

### Authentification
- Validation en temps réel des formulaires
- Messages d'erreur contextuels
- Simulation d'appels API avec délais
- Persistance des sessions

### Gestion des Cours
- Données stockées dans localStorage
- Filtrage multi-critères
- Interface de cartes responsive
- Système de notation et badges

### Interface Adaptative
- Sidebar collapsible sur mobile
- Menu utilisateur avec avatar
- Indicateurs visuels de statut
- Animations Material-UI

## 🎯 Compte de Démonstration

Pour tester l'application rapidement :
- **Email** : `demo@example.com`
- **Mot de passe** : `123456`

## 🔧 Scripts Disponibles

- `pnpm run dev` : Démarrage en mode développement
- `pnpm run build` : Construction pour la production
- `pnpm run preview` : Aperçu de la version de production

## 📝 Notes Techniques

- **Responsive Design** : Breakpoints Material-UI
- **Persistance** : localStorage pour les données utilisateur
- **Performance** : Lazy loading et optimisations React
- **Accessibilité** : Labels ARIA et navigation clavier

## 🎨 Personnalisation

Le thème Material-UI peut être personnalisé dans `src/contexts/ThemeContext.jsx` :
- Couleurs primaires et secondaires
- Typographie et espacements
- Composants stylisés

## 🚀 Améliorations Possibles

- Intégration d'une vraie API backend
- Système de progression des cours
- Notifications push
- Mode hors ligne
- Tests unitaires et d'intégration

---

**Développé avec ❤️ en React et Material-UI**

