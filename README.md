# Météo App - Next.js

Une application web moderne pour consulter les prévisions météorologiques, gérer vos villes favorites et suivre votre historique de recherche. Développée avec Next.js 15, TypeScript et l'App Router.

## 🌟 Fonctionnalités

- **Recherche de villes** : Trouvez n'importe quelle ville dans le monde avec des suggestions en temps réel grâce à l'API de géocodage.
- **Détails météo complets** :
    - Température actuelle et ressenti.
    - Humidité, vent, pression et indice UV.
    - Éphéméride (lever et coucher du soleil).
- **Prévisions sur 7 jours** : Visualisez l'évolution du temps pour la semaine à venir.
- **Gestion des favoris** : Ajoutez ou supprimez des villes de votre liste de favoris pour un accès rapide depuis la page d'accueil.
- **Persistance des données** : Vos favoris et votre historique de recherche sont sauvegardés localement dans votre navigateur.
- **Design Réactif** : Interface fluide et adaptée aux mobiles, tablettes et ordinateurs.
- **Mode Sombre/Clair** : Support natif du thème système.

## ✨ Fonctionnalités Originales
1. **Historique de Recherche intelligent** :
   - **Valeur ajoutée** : Permet de revenir instantanément sur les dernières villes consultées sans avoir à les retaper ou à les ajouter en favoris.
   - **Implémentation** : Les recherches réussies sont stockées dans le `localStorage`. L'historique est affiché sous la barre de recherche.

2. **Conseiller de Voyage & Activités (Weather Insights)** :
   - **Valeur ajoutée** : Transforme les données brutes (UV, vent, pluie, température) en conseils pratiques et personnalisés pour l'utilisateur.
   - **Implémentation** : Un moteur de recommandations analyse en temps réel les conditions pour suggérer des activités adaptées (ex: crème solaire pour UV élevé, musées en cas de pluie, randonnée si conditions idéales).

## 🛠 Technologies Utilisées

- **Framework** : [Next.js 15](https://nextjs.org/) (App Router)
- **Langage** : [TypeScript](https://www.typescriptlang.org/)
- **Style** : [Tailwind CSS 4](https://tailwindcss.com/)
- **API Météo** : [Open-Meteo](https://open-meteo.com/) (Gratuit, sans clé API)
- **Icônes** : Emojis natifs pour une performance optimale et un rendu cohérent.

## 🏗 Architecture

Le projet suit les meilleures pratiques de Next.js :
- **Server Components (SSR)** : Utilisés pour la page de détail (`/ville/[nom]`) afin de récupérer les données météo côté serveur, améliorant ainsi le SEO et les performances de chargement initial.
- **Client Components** : Utilisés pour les interactions dynamiques telles que la barre de recherche, la gestion du `localStorage` (favoris/historique) et les boutons d'action.
- **Routes Dynamiques** : Utilisation de `app/ville/[nom]/page.tsx` pour gérer l'affichage de n'importe quelle ville de manière dynamique.

## 🚀 Installation et Lancement

1. **Cloner le dépôt** :
   ```bash
   git clone <url-du-depot>
   cd app-meteo
   ```

2. **Configurer les variables d'environnement** :
   Créez un fichier `.env.local` à la racine du projet en vous basant sur le fichier `.env.example` :
   ```bash
   cp .env.example .env.local
   ```
   *Note : Actuellement, aucune clé API n'est requise pour Open-Meteo.*

3. **Installer les dépendances** :
   ```bash
   npm install
   ```

4. **Lancer le serveur de développement** :
   ```bash
   npm run dev
   ```

5. **Accéder à l'application** :
   Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📁 Structure du Projet

- `app/` : Contient les routes, layouts et pages (App Router).
- `components/` : Composants UI réutilisables (SearchBar, FavoriteButton, etc.).
- `lib/` : Utilitaires et fonctions de formatage.
- `types/` : Définitions d'interfaces TypeScript.
- `public/` : Actifs statiques.

## 📸 Captures d'écran

### Page d'accueil
![Page d'accueil](screenshots/homepage.png)

### Détails d'une ville
![Détails d'une ville](screenshots/ville_lille.png)

### Conseils & Activités (Weather Insights)
![Conseils et Activités 2](screenshots/conseils_activite_2.png)

---
Projet réalisé dans le cadre du module React/Next.js à l'ESGI.
