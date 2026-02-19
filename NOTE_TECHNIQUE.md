# Note Technique - EcoAction

## 1. Architecture

Le projet suit une architecture modulaire et propre, séparant clairement les responsabilités :

- **`app/`** : Contient les routes et la navigation (Expo Router). La structure de fichiers définit les URLs et la navigation (Tab bar, Modals).
- **`src/api/`** : Couche d'accès aux données. Utilise `axios` pour les requêtes HTTP.
- **`src/components/`** : Composants UI réutilisables (ex: `MissionItem`).
- **`src/context/`** : Gestion de l'état global (Authentification).
- **`src/hooks/`** : Hooks personnalisés (si nécessaire).
- **`src/types/`** : Définitions TypeScript partagées (Interfaces `Mission`, `User`, `Participation`).

Cette structure facilite la maintenance et l'évolution du projet.

## 2. Gestion de l'État et du Serveur (TanStack Query)

Nous utilisons **TanStack Query** pour gérer l'état serveur.

- **Fetching** : `useQuery` est utilisé pour récupérer les missions et les participations. Il gère automatiquement le cache, le chargement (`isLoading`) et les erreurs (`isError`).
- **Mutations** : `useMutation` est utilisé pour les actions de l'utilisateur (s'inscrire/se désinscrire).
- **Invalidation** : Après une mutation réussie, on invalide les requêtes concernées (`queryClient.invalidateQueries`) pour forcer un rafraîchissement des données et garantir la cohérence.

## 3. Stratégie de Cache et Optimistic UI

Pour offrir une expérience utilisateur fluide ("snappy"), nous avons mis en place l'**Optimistic UI** pour l'inscription aux missions.

**Fonctionnement :**
1. Lorsque l'utilisateur clique sur "Je participe !", on lance la mutation via `useMutation`.
2. **`onMutate`** : Avant même que la requête parte au serveur, on met à jour manuellement le cache de TanStack Query pour simuler l'ajout de la participation. L'interface se met à jour instantanément.
3. **`onError`** : Si la requête échoue, on revient à l'état précédent (rollback).
4. **`onSettled`** : On invalide les données réelles pour se resynchroniser avec le serveur.

Cela permet à l'utilisateur d'avoir un retour immédiat sans attendre la réponse du serveur.

## 4. Typage Complexe (TypeScript)

Le projet est entièrement typé en TypeScript.

- Les entités API (`Mission`, `User`) sont définies dans des interfaces strictes.
- Les props des composants sont typées.
- Les retours des fonctions API sont typés (`Promise<Mission[]>`).

Cela évite les erreurs d'exécution courantes et améliore l'expérience de développement (autocomplétion).
