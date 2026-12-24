# Alexandre Devroye — Portfolio

[![Site en ligne](https://img.shields.io/badge/site-alexandre--devroye.vercel.app-0B0B0C?style=flat-square&logo=vercel&logoColor=white)](https://alexandre-devroye.vercel.app)
![HTML](https://img.shields.io/badge/HTML-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

[![Aperçu du portfolio](og-image.jpg)](https://alexandre-devroye.vercel.app)

Mon portfolio personnel : mon parcours, mes projets, ma stack et mes activités en dehors du code.

Je suis étudiant en **bachelier Réseaux & Télécommunications à la HEH** (La Louvière, Belgique) et développeur full-stack, passionné par l'**intelligence artificielle**.

👉 **[alexandre-devroye.vercel.app](https://alexandre-devroye.vercel.app)**

---

## Sommaire

- [Fonctionnalités](#fonctionnalités)
- [Stack technique](#stack-technique)
- [Structure du projet](#structure-du-projet)
- [Modifier un projet](#modifier-un-projet)
- [Lancer le projet en local](#lancer-le-projet-en-local)
- [Déploiement](#déploiement)
- [Performance & SEO](#performance--seo)
- [Sécurité](#sécurité)
- [Contact](#contact)

## Fonctionnalités

- **Scène 3D** : un filet de métal traverse la page, un ordinateur et un téléphone montrent les projets (Three.js).
- **Fiches projets** : chaque projet s'ouvre avec sa conception, ses technologies et, souvent, une démo interactive.
- **Parcours** : l'année défile à mesure qu'on avance dans la page.
- **Responsive** : ordinateur et mobile.
- **Accessibilité** : navigation au clavier, `aria-*`, et prise en compte de `prefers-reduced-motion`, qui coupe les animations.

## Stack technique

| Domaine | Choix |
|---|---|
| Structure | HTML5 sémantique |
| Style | CSS natif |
| Interactions | JavaScript vanilla, sans framework |
| 3D | Three.js r128, hébergé avec le site |
| Typographie | Police système, Inter en secours (Google Fonts) |
| Hébergement | Vercel |

## Structure du projet

```
portfolio/
├── index.html             # La page : HTML et CSS
├── scene.js               # La scène 3D et l'ouverture des fiches
├── parcours.js            # L'animation du parcours
├── vercel.json            # Les en-têtes de sécurité
├── projets.js             # Les textes de tous les projets
├── cartes.js              # Le dessin des cartes projets
├── demos.js, demos/       # Les démos interactives
├── logos.js, img/logos/   # Les technologies et leurs logos
├── outils/generer.mjs     # Écrit les cartes en dur dans index.html
├── roadtoccna.html        # Le site ROADTOCCNA, montré dans sa fiche
├── alexandre-devroye*.jpg/.webp  # Photos indexées par Google : ne pas renommer
├── og-image.jpg           # Image d'aperçu pour les réseaux sociaux (1200×630)
├── google8128cb0367ea96b4.html   # Validation Google Search Console : ne pas supprimer
├── robots.txt
└── sitemap.xml
```

## Modifier un projet

Changer le texte dans `projets.js`, puis lancer :

```bash
node outils/generer.mjs
```

Cette commande recopie les cartes dans `index.html`, pour que Google les lise sans exécuter le JavaScript.

## Lancer le projet en local

Il n'y a rien à installer. Clone le dépôt, puis lance un petit serveur local :

```bash
git clone https://github.com/XELAEYORVED/portfolio.git
cd portfolio

# au choix :
npx serve .            # avec Node.js
python3 -m http.server # avec Python
```

Ouvre ensuite l'adresse affichée dans le terminal. Avec VS Code, l'extension **Live Server** fonctionne aussi.

## Déploiement

Le site est hébergé sur **Vercel** et se déploie tout seul :

- chaque push sur `main` met à jour la **production** ;
- chaque Pull Request reçoit une **URL d'aperçu**, pour vérifier les changements avant de les fusionner.

## Performance & SEO

**Performance**
- Photos en **WebP**, avec JPG de secours.
- La scène 3D s'arrête quand une fiche projet est ouverte.

**SEO**
- Balises `title`, `description` et `canonical` optimisées.
- **Open Graph / Twitter Cards**, pour un aperçu soigné sur LinkedIn, WhatsApp et Discord.
- **Données structurées JSON-LD** (`ProfilePage` / `Person`).
- Cartes projets écrites dans le HTML, lisibles sans JavaScript.
- Pages de démo en `noindex`, pour ne pas concurrencer la page principale.
- `robots.txt` et `sitemap.xml`, avec le site validé dans Google Search Console.

## Sécurité

Le site n'a ni serveur, ni compte, ni cookie. Les en-têtes de `vercel.json` protègent les visiteurs :

- **Content-Security-Policy** : seuls les scripts du site s'exécutent. Ne pas écrire de `<script>` directement dans une page, il serait bloqué : le mettre dans un fichier `.js`.
- **Anti-clickjacking** : le site ne peut pas être affiché dans la page d'un autre.
- **Permissions-Policy** : caméra, micro, position et paiement sont désactivés.
- Les démos tournent dans des iframes isolées (`sandbox`).

## Contact

- 💼 [LinkedIn](https://www.linkedin.com/in/alexandre-devroye-5b145624b/)
- 🐙 [GitHub](https://github.com/XELAEYORVED)
- ▶️ [YouTube — Alex Way](https://www.youtube.com/@alexdevway)
- ✉️ [alexandre.devroye@std.heh.be](mailto:alexandre.devroye@std.heh.be)

---

© 2026 Alexandre Devroye. Le code est consultable, mais les photos et les contenus personnels restent ma propriété.
