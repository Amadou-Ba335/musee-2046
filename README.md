# 🏛️ Musée des réussites de l'Humanité (2006 → 2046)

Projet Nuit de l'Info 2026 · **Défi Eurotunnel : mode « Traversée sous la Manche »**

Un musée virtuel bilingue (FR / EN) des inventions et découvertes de 2006 à 2046.
Il reste utilisable **sans connexion** ou avec une **connexion lente**, et propose un
voyage interactif sous la Manche pensé pour les familles.

```
musee-2046/
├── front/     → le site (React + Vite + Tailwind + PWA)
└── backend/   → le serveur de contenu (Strapi + base SQLite)
```

---

## 1. Ce qu'il faut installer

- **Node.js 22** (ou plus récent, jusqu'à 26) : https://nodejs.org
- Vérifier dans un terminal : `node -v` doit afficher `v22…` ou plus.

---

## 2. Lancer le backend (Strapi)

```bash
cd backend
npm install        # la première fois seulement (un peu long)
npm run develop
```

- Au **premier démarrage**, Strapi remplit tout seul la base avec **4 salles et 11 inventions**
  (fichier `backend/data/musee.json`) et rend ces données lisibles publiquement.
- L'API répond sur http://localhost:1337/api/inventions et http://localhost:1337/api/salles
- L'administration est sur http://localhost:1337/admin : créez votre compte admin la première fois,
  puis ajoutez ou modifiez des inventions dans **Content Manager** (n'oubliez pas **Publish**).

> Le fichier `backend/.env` contient des clés secrètes : il n'est **pas** envoyé sur GitHub.
> Sur un autre ordinateur, copiez `.env.example` en `.env` (valeurs de démo, à changer avant une mise en production).

## 3. Lancer le front (React)

Dans un **deuxième terminal** :

```bash
cd front
npm install        # la première fois seulement
npm run dev
```

Ouvrez l'adresse affichée (souvent http://localhost:5173).

- La bannière en haut dit d'où viennent les données :
  - 🟢 « En ligne · données à jour depuis le serveur » : Strapi répond.
  - 🟠 « Serveur injoignable · version intégrée » : Strapi est éteint, le site utilise `front/src/data/musee.json`.
  - 📴 « Hors connexion · version enregistrée le … » : pas de réseau, le site lit sa copie locale (IndexedDB).
- Pour pointer vers un autre serveur Strapi : créez `front/.env` avec `VITE_API_URL=https://mon-strapi.exemple.com`.

---

## 4. Comment marche le mode hors connexion ? (expliqué simplement)

Il y a **deux** mécanismes :

1. **L'application elle-même** (HTML, JS, CSS) est gardée par un *service worker*, un petit programme
   que le navigateur installe en arrière-plan grâce à `vite-plugin-pwa`. Sans réseau, c'est lui qui
   renvoie la page. ⚠️ Il ne s'active qu'avec la version « construite » (`npm run build`), pas avec `npm run dev`.
2. **Les données** (salles, inventions) : à chaque chargement réussi depuis Strapi, une copie est rangée
   dans **IndexedDB** (une petite base de données du navigateur). Si le réseau manque, on lit cette copie.
   S'il n'y a encore aucune copie, on utilise les données intégrées au code. Code : `front/src/lib/api.js`.

Les illustrations des inventions (`front/public/images/inventions/`) sont aussi gardées par le service worker,
donc elles restent visibles hors ligne. Une image envoyée dans Strapi est mise en cache dès qu'elle a été vue une fois.

Le quiz, le défi bilingue et le meilleur score (dans `localStorage`) n'ont jamais besoin du réseau.

## 5. Tester le hors connexion avec les DevTools (Chrome / Edge)

```bash
cd front
npm run build      # fabrique la version finale dans front/dist
npm run preview    # la sert sur http://localhost:4173
```

1. Ouvrez http://localhost:4173 **avec Strapi allumé**, attendez la bannière verte.
2. Ouvrez les DevTools : touche **F12** (ou clic droit → Inspecter).
3. Onglet **Application** → **Service workers** : vous devez voir `sw.js` « activated and is running ».
4. Onglet **Network** (Réseau) → menu déroulant **No throttling** → choisissez **Offline**.
5. Rechargez la page (**F5**) : le musée s'affiche quand même, la bannière dit « Hors connexion ».
   Naviguez dans les salles, ouvrez une fiche, faites le quiz : tout marche.
6. Pour une **connexion dégradée**, choisissez **Slow 3G** au lieu de Offline.
7. Remettez **No throttling** : les données se mettent à jour toutes seules.

Pour voir le cache : onglet **Application** → **IndexedDB** → `keyval-store` → clé `musee-cache`.
Pour repartir de zéro : **Application** → **Storage** → **Clear site data**.

---

## 6. Le mode « Traversée sous la Manche »

Sur l'accueil, cliquez **🚆 Embarquer pour la Traversée**. Un panneau apparaît en bas et un minuteur
enchaîne les événements (on peut aussi cliquer **Événement suivant**, mettre en pause ou débarquer) :

| Étape | Ce qui se passe dans l'interface |
|---|---|
| 🚆 Embarquement | Message de bienvenue, le musée est déjà enregistré pour le voyage |
| 🌑 Tunnel | **Mode sombre** + **réseau coupé (simulé)** : le musée lit ses données enregistrées |
| 🌊 Remous | **L'écran tremble légèrement** (remplacé par un cadre si l'utilisateur a réduit les animations) |
| 🇬🇧 Contrôle britannique | **L'interface passe en anglais** |
| 👨‍👩‍👧 Pause en famille | Fenêtre avec **activités hors ligne** : quiz ou défi bilingue. Le voyage attend la famille |
| 🇫🇷 Retour côté français | **Retour au français**, au mode clair et au réseau |
| 🏁 Arrivée | Fin du voyage |

Le code est dans `front/src/context/TraverseeContext.jsx` (liste `EVENEMENTS` : changez les durées ici).

## 7. Accessibilité

- Lien « Aller au contenu » au clavier (touche Tab), contour de focus bien visible.
- Bannière et événements annoncés aux lecteurs d'écran (`role="status"`, `aria-live`).
- `<html lang>` mis à jour quand la langue change.
- Fenêtre « Pause en famille » en `<dialog>` natif : focus piégé, fermeture avec Échap.
- Respect de « réduire les animations » du système.
- Bouton mode sombre / clair et FR / EN toujours disponibles dans l'en-tête.

## 8. Où modifier quoi ?

| Je veux… | Fichier |
|---|---|
| Changer les textes de l'interface | `front/src/locales/fr.json` et `en.json` |
| Ajouter des questions au quiz | `front/src/data/quiz.js` |
| Ajouter une invention | Admin Strapi, ou `backend/data/musee.json` + `front/src/data/musee.json` (données de secours) |
| Changer l'illustration d'une invention | `front/public/images/inventions/<slug>.svg` (ou envoyer une image dans le champ **image** de Strapi : elle passe en priorité) |
| Changer l'ordre / la durée des événements | `front/src/context/TraverseeContext.jsx` |

## 9. Mettre en ligne

Tout est expliqué pas à pas dans **[DEPLOIEMENT.md](DEPLOIEMENT.md)** : Strapi sur Render (fichier `render.yaml`)
et le front sur Vercel (fichier `front/vercel.json`), les deux gratuits.

Le site ne dépend jamais du serveur pour s'afficher : il montre tout de suite sa version enregistrée
(ou intégrée), puis se met à jour quand Strapi répond, même s'il met une minute à se réveiller.
