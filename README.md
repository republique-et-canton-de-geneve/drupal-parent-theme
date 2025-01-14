# Drupal EDG base theme

POC pour tester l'idée suivante: avoir un thème Drupal charté État de Genève (charte internet), 
et l'utiliser sur chaque projet Drupal comme thème parent. 
Ensuite, chaque site peut avoir un sous-thème pour le surcharger.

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


3. Sa dépendance avec le module `vendor_stream_wrapper` implique de l'activer dans le projet:
```
drush en vendor_stream_wrapper && drush cr
```

## Utilisation
Ce thème a été conçu à la fois pour être appliqué tel quel et pour être étendu.

### Utiliser le thème tel quel
Dans le premier cas, il suffit de le paraméter comme thème "front" par défaut:
```
drush config-set system.theme default edg_base
```
### Utiliser le thème comme thème parent
Dans le second cas, créer un nouveau sous-thème dans le dossier `themes/custom` dont le fichier `info.yml` 
contient par exemple:
```
name: Fluffiness
type: theme
description: 'A subtheme of edg_base that offers extra fluffiness.'
core_version_requirement: ^8 || ^9 || ^10 || ^11
base theme: edg_base
libraries:
- fluffiness/global-styling
libraries-override:
  edg_base/global-styling: false
```
Dans ce cas de figure, le sous-thème `fluffiness` surcharge la librairie `edg_base/global-styling` avec sa propre 
librairie `fluffiness/global-styling`.

Afin de bénéficier de l'inclusion des fichiers SCSS de Bootstrap, et donc pouvoir utiliser et surcharger les 
variables SCSS de ce framework, il est recommandé de le faire de la manière suivante dans un fichier SCSS:
```
// Initialisation de variables propres au projet:
$fluffiness-green:  #227d5f

// Surcharge des variables bootstrap:
$primary:           $fluffiness-green;

// Import du SCSS principal de edg_base qui importe lui-même bootstrap:
@import "../../../contrib/edg_base/scss/custom";
```
Ce fichier SCSS doit ensuite être compilé en CSS et être appelé dans la librairie `fluffiness/global-styling`.


Ne pas oublier d'activer le sous-thème et de le configurer comme thème par défaut:
```
drush theme:enable SUBTHEME_MACHINE_NAME && drush config-set system.theme default SUBTHEME_MACHINE_NAME
```
Et désactiver l'aggréagation des fichiers CSS le temps de l'implémentation:
```
drush config-set system.performance css.preprocess 0 -y
```

## Mise à jour du thème
Si la charte internet de l'État de Genève devait évoluer et présenter par exemple de nouveaux éléments, 
suivre les étapes suivantes. A savoir qu'il est préférable dans ce cas de travailler sur le thème localement,
voir la section "Tester et modifier le thème localement au sein d'un projet Drupal" plus bas.

1. Pour pouvoir à nouveau compiler le SCSS avec le chemin de Bootstrap correct (donc celui dans le repo hugau/edg_base),
décommenter la ligne 11 de `scss/custom.scss` et commenter la ligne 14 pour obtenir ceci:
```
// To build SCSS:
@import "../vendor/twbs/bootstrap/scss/bootstrap";


// To have the right path to vendor when included in subtheme.
// @import "../../../../../vendor/twbs/bootstrap/scss/bootstrap";
```
2. Compiler le SCSS:
```
npm run sass -- --watch scss:css
```

3. Une fois la SCSS compilée et validée, supprimer les changements effectués dans `scss/custom.scss` lors de 
l'étape 1 pour revenir à:
```
// To build SCSS:
// @import "../vendor/twbs/bootstrap/scss/bootstrap";

// To have the right path to vendor when included in subtheme.
@import "../../../../../vendor/twbs/bootstrap/scss/bootstrap";
```

## Tester et modifier le thème localement au sein d'un projet Drupal
Dans un projet Drupal de test.

1. Inclure le thème par symlink en ajoutant dans le `composer.json` du projet-test:
```
"repositories": [
   {
       "type": "path",
       "url": "/full/or/relative/path/to/development/package"
   }
]
```
Cette déclaration doit être située au-dessus de celle du `vcs` (si celle-ci est présente) pour être priorisée lors de 
l'installation par composer.

2. Inclure ensuite les sources du thème dans le projet-test (adapter le chemin):
```
composer require require hugau/edg_base @dev"
```

De cette manière, le thème peut être directement modifié et testé dans un projet Drupal complet.