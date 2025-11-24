# Drupal EDG base theme

Thème Drupal implémentant le design system de l'État, et implémenté en tant que thème parent.
Chaque site ou application doit avoir un sous-thème pour le compléter selon ses propres besoins.

Ce thème propose:
- L'implémentation du Design System via TailwindCSS.
- L'ajout des icons Material et de la police de caractère Roboto.
- L'implémentation complète du header et du footer (à voir à l'avenir si les webcomponents les remplaceront).
- La gestion du lightmode (en lecture du système de l'utilisateur et selon son choix).

## Installation
1. Dans le projet où l'on souhaite installer ce thème, ajouter la configuration suivante dans le `composer.json`:
```
"repositories": [
   {
       "type": "vcs",
       "url": "https://git.devops.etat-ge.ch/gitlab/DEVELOPPEUR-PHP/drupal-edg-base"
   }
]
```

2. Puis installer le thème:
```
composer require hugau/edg_base "dev-main"
```
`"dev-main"` sera remplacé par un tag de version dans un futur proche.

Le thème sera installé dans le dossier `themes/contrib`.


## Utilisation
Ce thème a été conçu pour être étendu par un thème enfant propre au projet.

### Créer un thème enfant
Créer un nouveau thème dans le dossier `themes/custom`.

#### Fichier info.yml
Le fichier `info.yml` doit dépenddre de `edg_base` et contient par exemple:
```
name: Fluffiness
type: theme
description: 'A subtheme of edg_base that offers extra fluffiness.'
core_version_requirement: ^10 || ^11
base theme: edg_base
libraries:
- fluffiness/tailwindcss
```
#### Fichier libraries.yml
La librairie `fluffiness/tailwindcss` doit être définie de la manière suivante:
```
tailwindcss:
  css:
    base:
      dist/tailwind.css: {}
  dependencies:
    - edg_base/ge_theme
```
Elle dépend donc de `edg_base/ge_theme` qui va importer le fichier `primitives.css` du CDN.

Pour créer la librairie `fluffiness/tailwindcss`, il faut ensuite:

1. Installer TailwindCSS dans le projet, voir https://tailwindcss.com/docs/installation/tailwind-cli.
2. Créer un fichier `src/main.css` et y ajouter:
```
@import "tailwindcss";
@import "../../../contrib/edg_base/src/tailwind.css";
@source "../../../contrib/edg_base/templates";

/* Compléter ici avec les besoins du projet. */
```

3. Compiler le fichier avec la commande:
```
npx @tailwindcss/cli -i ./src/main.css -o ./dist/tailwind.css
```
Ainsi, le fichier `dist/tailwind.css` appelé dans la librairie est généré.


> Ne pas hésiter à voir le projet ge.ch pour s'inspirer de sa structure, de ses commandes yarn, etc.


## Mise à jour du thème dans les projets
Si le design sytem de l'État de Genève évolue (présente de nouveaux éléments ou corrige des variables), 
il faudra le mettre à jour sur les différents projets l'utilisant:

```
composer update hugau/edg_base
```

## Tester et modifier le thème localement au sein d'un projet Drupal
Dans un projet Drupal de test,

1. Inclure le thème par symlink en ajoutant dans le `composer.json` du projet-test:
```
"repositories": [
   {
       "type": "path",
       "url": "../edg_base"
   }
]
```
Cette déclaration doit être située au-dessus de celle du `vcs` (si celle-ci est présente) pour être priorisée lors de 
l'installation par composer.

2. Inclure ensuite les sources du thème dans le projet test (adapter le chemin):
```
composer require hugau/edg_base @dev
```

De cette manière, le thème peut être directement modifié et testé dans un projet Drupal complet.
