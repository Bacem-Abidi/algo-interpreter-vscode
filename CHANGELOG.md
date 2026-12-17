# Changelog

Toutes les modifications notables de l'extension AT# seront documentées ici.

Le format s'appuie sur [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/)
et ce projet adhère au [Versionnage Sémantique](https://semver.org/lang/fr/).

## [Non publié]

### Prévu

- Débogueur pas-à-pas (DAP) : points d'arrêt, step-over/into/out, inspection des variables
- Transpilation vers C et Python
- Go-to-definition (`F12`)
- Signatures complètes dans l'autocomplétion des fonctions prédéfinies

## [1.0.0] — 2026-12-17

### Ajouté

- Coloration syntaxique TextMate pour `.algo` (mots-clés, types, chaînes, commentaires,
  opérateurs, fonctions prédéfinies)
- Vérification en direct avec diagnostics inline (via le LSP `atsharp-lsp`)
- Autocomplétion : mots-clés, types, fonctions prédéfinies, variables et fonctions utilisateur
- Survol (hover) : affiche le type d'une variable
- Commandes :
  - **AT# : Exécuter le fichier courant** (`Ctrl+F5`)
  - **AT# : Vérifier sans exécuter**
  - **AT# : Transpiler vers un autre langage…** (stub)
- Raccourci `Ctrl+F5` pour lancer le fichier actif
- Configuration `atsharp.path` pour pointer vers un binaire `atsharp` personnalisé
- Détection automatique du binaire : `bin/` bundlé → `~/.cargo/bin` → `target/`
- Détection automatique de la racine de projet pour retrouver les binaires en développement

### Limites connues

- La transpilation affiche une erreur « non implémenté »

## [0.0.1] — version initiale de développement

Prototype interne non publié.
