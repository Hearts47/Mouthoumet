# 🏛️ Projet Refonte Site Mouthoumet

Développement d'une maquette fonctionnelle avec Tailwind CSS

---

## 📋 Sommaire

1. [Présentation du projet](#présentation-du-projet)
2. [Objectifs](#objectifs)
3. [Structure du site](#structure-du-site)
4. [Technologies utilisées](#technologies)
5. [Conformité légale](#conformité-légale)
6. [Guide d'installation](#guide-dinstallation)
7. [Crédits](#crédits)

---

## Présentation du projet

### Contexte

Mouthoumet est une commune rurale de 113 habitants située au cœur des Hautes-Corbières (Aude, Occitanie). Le site internet actuel (mouthoumet.fr) nécessite une refonte complète pour :
- Moderniser le design et l'ergonomie
- Améliorer l'expérience utilisateur (UX)
- Se conformer aux obligations légales (RGPD, RGAA, mentions légales)
- Optimiser les performances (Green IT)

### Mission

Concevoir une maquette fonctionnelle responsive du nouveau site avec le framework Tailwind CSS

---

## Objectifs

### Objectifs pédagogiques

- ✅ Mener un audit critique du site existant
- ✅ Mettre en place une veille technologique et juridique
- ✅ Concevoir une architecture d'information claire
- ✅ Développer une maquette responsive avec Tailwind CSS
- ✅ Intégrer les exigences RGPD, accessibilité (RGAA) et Green IT

### Critères d'évaluation

- [x] Respect des consignes données
- [x] Code commenté et structuré
- [x] Organisation cohérente des dossiers et fichiers
- [x] 4 à 6 pages fonctionnelles (dont Contact et Mentions légales obligatoires)
- [x] Utilisation avancée de Tailwind CSS (composants, utilitaires)
- [x] HTML5 sémantique
- [x] Formulaire de contact fonctionnel et sécurisé
- [x] Design moderne et ergonomique
- [x] Contenu de qualité
- [x] Conformité RGPD, RGAA et Green IT

---

## Structure du site

### Architecture des fichiers

```
RefonteMouthoumet
│
├── index.html                             # Page d'accueil
├── vieLocale.html                         # Vie locale et services
├── actualites.html                        # Actualités municipales
├── contact.html                           # Formulaire de contact (obligatoire)
├── mentionsLegales.html                   #(obligatoire)
├── politiqueDeConfidentialiteialité.html  # Conformité RGPD
│
├── assets/
│   ├── StyleSheets/
│   │   └── styles.css             # Styles CSS personnalisés
│   │
│   ├── images/
│   │   ├── batimentCorner.webp      
│   │   ├── batimentMontagnes.webp 
│   │   ├── canalPont.webp   
│   │   ├── HERO.jpg
│   │   ├── logoCorbieres.webp      
│   │   ├── marieDos.webp 
│   │   ├── passageEglise.webp   
│   │   ├── paysageCorbieres.jpg
│   │   └──placePublique.webp
│   │   
│   ├── JS/
│   └── scripts.js          
│
└── README.md                       # Documentation du projet (ce fichier)
```

### Pages du site

| Page | Fichier                           | Objectif |
|------|-----------------------------------|----------|
| **Accueil** | `index.html`                      | Présentation du village, actualités en avant, services |
| **Vie locale** | `vieLocale.html`                  | Services, commerces, associations, équipements |
| **Actualités** | `actualites.html`                 | Actualités municipales, bulletins, événements |
| **Contact** | `contact.html`                    | Formulaire de contact avec validation et RGPD |
| **Mentions légales** | `mentionsLegales.html`            | Informations légales obligatoires (LCEN) |
| **Politique RGPD** | `politiqueDeConfidentialite.html` | Traitement des données personnelles |

---

## Technologies utilisées

### Frontend

- **HTML5** : Structure sémantique (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- **Tailwind CSS 3.x** : Framework CSS utility-first (via CDN)
- **JavaScript ES6** : Interactivité (menu mobile, bannière cookies, bouton retour en haut de page, année dynamique)


**Configuration personnalisée :**
```javascript
colors: {
    'primary': '#2563EB',      // Bleu institutionnel
    'secondary': '#10B981',    // Vert nature (Corbières)
    'accent': '#D97706',       // Ocre terroir (patrimoine)
    'neutral-dark': '#1F2937'  // Gris foncé (texte)
}
```

---

## Conformité légale

### 1. RGPD (Règlement Général sur la Protection des Données)

**Mise en œuvre :**
- ✅ **Bannière cookies** : Affichage au premier chargement avec choix accepter/refuser
- ✅ **Politique de confidentialité** : Page dédiée expliquant le traitement des données
- ✅ **Formulaires** : Case de consentement obligatoire avec lien vers la politique
- ✅ **Stockage local** : Choix de l'utilisateur enregistré dans `localStorage`

**Données collectées :**
- Formulaire de contact : nom, email, message
- Cookies : consentement utilisateur uniquement

**Droits des utilisateurs :**
- Accès, rectification, suppression des données
- Opposition au traitement
- Portabilité des données

### 2. Mentions légales (Loi LCEN)

**Informations obligatoires présentes :**
- ✅ Éditeur du site : Mairie de Mouthoumet
- ✅ Directeur de publication : Maire de Mouthoumet (nom à compléter)
- ✅ Hébergeur : nom, adresse, téléphone (à compléter)
- ✅ SIRET de la commune (à compléter)
- ✅ Coordonnées complètes
- ✅ Propriété intellectuelle

### 3. Accessibilité numérique (RGAA)

**Critères appliqués :**
- ✅ **HTML sémantique** : Balises appropriées pour la structure
- ✅ **Textes alternatifs** : `alt` sur toutes les images
- ✅ **Contrastes** : Ratios conformes WCAG AA (4.5:1 minimum)
- ✅ **Navigation clavier** : Tous les éléments interactifs accessibles au clavier
- ✅ **Aria-labels** : Sur boutons sans texte visible
- ✅ **Responsive** : Accessibilité sur tous supports (mobile, tablette, desktop)

**Déclaration d'accessibilité :**
- À ajouter (générateur disponible sur https://betagouv.github.io/a11y-generateur-declaration/)

### 4. Green IT / Écoconception web

**Bonnes pratiques appliquées :**
- ✅ **Images optimisées** : Format WebP, compression, lazy loading prévu
- ✅ **Polices système** : Pas de Google Fonts (économie de requêtes HTTP)
- ✅ **CSS minimal** : Utilisation des utilitaires Tailwind (pas de CSS custom inutile)
- ✅ **Performance** : Temps de chargement < 2 secondes visé

**Mesures recommandées :**
- Tester avec **LightHouse**

---

## Guide d'installation

### Prérequis

- Navigateur web moderne (Chrome, Firefox, Edge, Safari)
- Éditeur de code (VS Code, WebStorm)
- Serveur local optionnel (Live Server, XAMPP, WAMP) pour tester les formulaires

### Personnalisation

#### Modifier les couleurs

Dans `index.html` (et toutes les pages), section `<script>` :
```javascript
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'primary': '#VOTRE_COULEUR',     // Modifier ici
                'secondary': '#VOTRE_COULEUR',  // Modifier ici
                // ...
            }
        }
    }
}
```

#### Ajouter des images

1. Placer les images dans `assets/images/`
2. Optimiser en WebP avec un outil comme :
    - https://squoosh.app/ (en ligne)
    - TinyPNG (en ligne)
3. Remplacer les placeholders dans le code :
   ```html
   <!-- Avant (placeholder) -->
   <div class="bg-gray-200">Placeholder image</div>
   
   <!-- Après (image réelle) -->
   <img src="assets/images/village.webp" alt="Vue du village de Mouthoumet" class="w-full h-auto rounded-lg">
   ```

---

## Fonctionnalités

### Composants développés

#### Navigation
- **Menu responsive** avec burger mobile
- **Sticky header** (reste visible en haut lors du scroll)
- **Navigation au clavier** accessible

#### Sections de la page d'accueil
1. **Hero section** : Bannière d'accueil avec titre, description et CTA
2. **Chiffres clés** : 4 statistiques du village (habitants, altitude, classements)
3. **Actualités** : 3 dernières actualités en cards
4. **Services** : 4 services principaux (ludothèque, commerce, café, jardins)
5. **Présentation** : Texte de présentation du village avec badges écologiques
6. **Accès rapides** : 4 liens vers pages fréquemment consultées

#### Footer
- **4 colonnes** : À propos, Navigation, Contact, Horaires
- **Réseaux sociaux** : Lien vers Facebook
- **Mentions légales** : Liens conformité RGPD

#### Bannière cookies
- **Affichage automatique** après 1 seconde (si pas de choix précédent)
- **Boutons Accepter/Refuser**
- **Mémorisation** via `localStorage` (pas de réaffichage)
- **Lien** vers politique de confidentialité

---

## Charte graphique

### Palette de couleurs

| Couleur | Code HEX | Usage |
|---------|----------|-------|
| **Bleu primaire** | `#2563EB` | Boutons, liens, éléments principaux |
| **Vert secondaire** | `#10B981` | Nature, écologie, labels environnementaux |
| **Ocre accent** | `#D97706` | Patrimoine, culture, mise en avant |
| **Gris foncé** | `#1F2937` | Textes, footer |
| **Gris clair** | `#F9FAFB` | Arrière-plans, cartes |

### Typographie

- **Police** : Système (via Tailwind) - Inter, Helvetica, Arial, sans-serif
- **Hiérarchie** :
    - H1 : 48px (mobile : 32px)
    - H2 : 32px (mobile : 24px)
    - H3 : 24px (mobile : 20px)
    - Texte : 16px (mobile : 14px)

### Espacements

- **Sections** : `py-16` (64px vertical)
- **Container** : `max-width: 1280px` + `px-4` (padding horizontal)
- **Grilles** : `gap-8` (32px entre éléments)

---

## Checklist de validation

### Code

- [x] HTML5 valide
- [x] Code commenté
- [x] Structure sémantique respectée
- [x] Responsive mobile-first
- [x] Pas d'erreurs console JavaScript

### Design

- [x] Design cohérent sur toutes les pages
- [x] Contrastes de couleurs accessibles (WCAG AA)
- [x] Hover states sur éléments interactifs
- [x] Animations subtiles (transitions CSS)

### Fonctionnalités

- [x] Navigation responsive fonctionnelle
- [x] Tous les liens internes opérationnels
- [x] Bannière cookies avec mémorisation
- [x] Formulaire de contact avec validation (page contact.html)

### Conformité

- [x] Bannière cookies RGPD
- [x] Politique de confidentialité
- [x] Mentions légales complètes
- [x] Accessibilité RGAA niveau A minimum
- [x] Images optimisées (WebP)

---

## Ressources et références

### Documentation

- **Tailwind CSS** : https://tailwindcss.com/docs
- **RGPD (CNIL)** : https://www.cnil.fr/fr/rgpd-de-quoi-parle-t-on
- **RGAA** : https://accessibilite.numerique.gouv.fr/
- **Green IT** : https://www.greenit.fr/

### Outils utilisés

- **Tailwind CSS CDN** : Framework CSS
- **Squoosh** : Optimisation d'images (https://squoosh.app/
- **WAVE** : Test d'accessibilité (https://wave.webaim.org/)
- **EcoIndex** : Mesure impact environnemental (https://www.ecoindex.fr/)

---

## Évolutions futures

### Améliorations prévues

- [ ] Backend (PHP/Node.js) pour traitement formulaire de contact
- [ ] Base de données pour gestion des actualités
- [ ] Espace administration (WordPress)
- [ ] Multilingue
- [ ] PWA (Progressive Web App)
- [ ] Carte interactive OpenStreetMap

## Crédits

### Développement

- **Étudiants** : Duncan et Silas

### Contenu

- **Mairie de Mouthoumet** : Contenu textuel et informations municipales
- **Site source** : https://mouthoumet.fr/

### Technologies

- **Tailwind CSS** : Framework CSS by Tailwind Labs
- **Icons** : Heroicons (intégrés via SVG)


---

## Licence

© 2025 Mairie de Mouthoumet. Tous droits réservés.  
Projet pédagogique réalisé dans le cadre du BTS SIO.

---

**Dernière mise à jour** : Décembre 2025  
**Version** : 1.0