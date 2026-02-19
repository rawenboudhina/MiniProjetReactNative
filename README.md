# EcoAction - Plateforme de Bénévolat Environnemental

EcoAction est une application mobile développée avec React Native et Expo, permettant aux citoyens de s'engager dans des missions de bénévolat environnemental.

## 🚀 Fonctionnalités

- **Authentification** : Connexion simplifiée (Mock).
- **Exploration** : Liste des missions avec filtrage par catégorie et recherche textuelle.
- **Participation** : Inscription et désinscription aux missions avec mise à jour immédiate (Optimistic UI).
- **Mes Missions** : Suivi des missions auxquelles l'utilisateur est inscrit.
- **Profil** : Statistiques de l'utilisateur.

## 🛠 Technologies

- **Frontend** : React Native, Expo, Expo Router
- **Langage** : TypeScript
- **Style** : NativeWind (Tailwind CSS)
- **État & Réseau** : TanStack Query
- **Backend** : JSON-Server (Mock API)

## 📦 Installation et Lancement

1.  **Installer les dépendances** :
    ```bash
    npm install
    ```

2.  **Lancer le Mock API** (dans un terminal séparé) :
    ```bash
    npm run api
    ```
    *Note : Sur Android Emulator, l'API est accessible via `10.0.2.2`. Sur un appareil physique, assurez-vous que votre téléphone et votre ordinateur sont sur le même réseau et mettez à jour `API_URL` dans `src/api/client.ts` avec l'adresse IP de votre ordinateur.*

3.  **Lancer l'application** :
    ```bash
    npm start
    ```
    - Appuyez sur `a` pour Android (nécessite un émulateur ou un appareil connecté).
    - Appuyez sur `w` pour Web.

## 📝 Credentials de test

- **Email** : `user@example.com`
