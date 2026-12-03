# 🚀 Mettre le musée en ligne (Render + Vercel)

Deux morceaux à mettre en ligne, dans cet ordre :

1. **Le backend Strapi sur Render** (gratuit) → donne une adresse du type `https://musee-2046-backend.onrender.com`
2. **Le front React sur Vercel** (gratuit) → donne l'adresse à montrer au jury, du type `https://musee-2046.vercel.app`

Avant de commencer : les fichiers `render.yaml`, `front/vercel.json` et `backend/config/middlewares.js`
doivent être **poussés sur GitHub** (`git add .` → `git commit -m "deploiement"` → `git push`).

---

## Étape 1 : Strapi sur Render (≈ 10 minutes)

1. Allez sur https://render.com → **Get Started** → **Sign in with GitHub** (compte Amadou-Ba335).
2. En haut à droite : **New +** → **Blueprint**.
3. **Connect a repository** : si `musee-2046` n'apparaît pas, cliquez **Configure account** et autorisez Render à voir ce dépôt.
4. Choisissez `Amadou-Ba335/musee-2046` → **Connect**.
5. Render lit le fichier `render.yaml` et affiche un service `musee-2046-backend`. Donnez un nom au Blueprint (ex. `musee`) → **Apply** (ou **Deploy Blueprint**).
6. Cliquez sur le service `musee-2046-backend` puis l'onglet **Logs**. Attendez (5 à 10 min) la ligne
   `Strapi started successfully`. Le statut passe à **Live** ✅.
7. Copiez l'adresse affichée en haut (ex. `https://musee-2046-backend.onrender.com`).
8. Test : ouvrez `https://VOTRE-ADRESSE.onrender.com/api/inventions` dans le navigateur → vous devez voir du texte JSON avec les inventions.

> 💤 **Bon à savoir sur l'offre gratuite de Render**
> - Le serveur **s'endort après 15 minutes** sans visite et met **environ 1 minute** à se réveiller.
>   Ce n'est pas grave : le site affiche tout de suite sa version enregistrée, avec le message
>   « Connexion au serveur du musée… », puis passe aux données du serveur dès qu'il répond.
> - La base SQLite **est remise à zéro à chaque redémarrage** : les 11 inventions d'exemple sont réimportées
>   automatiquement, mais ce que vous ajoutez dans l'admin Strapi en ligne sera perdu. Pour la démo, ajoutez
>   plutôt vos inventions dans `backend/data/musee.json` (+ `front/src/data/musee.json`) puis poussez sur GitHub.
> - 👉 **Juste avant de passer devant le jury, ouvrez l'adresse Render une fois** pour réveiller le serveur.

## Étape 2 : le front sur Vercel (≈ 5 minutes)

1. Allez sur https://vercel.com → **Sign Up** / **Log in** → **Continue with GitHub**.
2. **Add New…** → **Project**.
3. Dans la liste, trouvez `musee-2046` → **Import** (s'il n'y est pas : **Adjust GitHub App Permissions** et ajoutez le dépôt).
4. Réglages du projet :
   - **Root Directory** : cliquez **Edit** → choisissez **`front`** → **Continue**.
   - **Framework Preset** : **Vite** (normalement détecté tout seul).
   - Ouvrez **Environment Variables** et ajoutez :
     - Key : `VITE_API_URL`
     - Value : l'adresse Render copiée à l'étape 1, **sans `/` à la fin**
5. **Deploy**. Après 1 minute : 🎉 **Congratulations**. Cliquez sur l'aperçu pour ouvrir le site.
6. Copiez l'adresse du site (ex. `https://musee-2046.vercel.app`) : c'est celle à donner au jury.

## Étape 3 (conseillée) : n'autoriser que votre site à lire l'API

1. Sur Render → service `musee-2046-backend` → **Environment**.
2. Modifiez `CORS_ORIGINS` : remplacez `*` par l'adresse Vercel (ex. `https://musee-2046.vercel.app`, sans `/` à la fin).
3. **Save Changes** → Render redémarre le serveur tout seul.

## Vérifier que tout marche

- Ouvrez le site Vercel : la bannière devient verte « En ligne · données à jour depuis le serveur du musée ».
- Testez le hors connexion comme en local : F12 → **Network** → **Offline** → F5. Le musée reste visible.
- Sur téléphone (Chrome / Edge), le menu propose **Installer l'application** : c'est la PWA.

## Mettre à jour le site plus tard

Il suffit de pousser sur GitHub (`git push`) : Vercel **et** Render redéploient automatiquement.

## En cas de souci

| Problème | Solution |
|---|---|
| La bannière reste orange « Serveur injoignable » | Vérifiez `VITE_API_URL` sur Vercel (Settings → Environment Variables), puis **Deployments → ⋯ → Redeploy** (la variable n'est prise en compte qu'au build). |
| Erreur « CORS » dans la console (F12) | Sur Render, mettez `CORS_ORIGINS` à `*` ou à l'adresse exacte du site Vercel. |
| Le build Render échoue avec « heap out of memory » | Le plan gratuit a peu de mémoire : envoyez-moi les logs, on ajustera. |
| Une page renvoie 404 quand on la recharge sur Vercel | Vérifiez que `front/vercel.json` est bien sur GitHub. |
