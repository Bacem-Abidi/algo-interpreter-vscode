# AT# — Algorithmique Tunisienne

IDE pour le langage **AT#** — le pseudo-code algorithmique enseigné dans les lycées et
première année universitaire en Tunisie.

![AT# logo](icon.png)

## ✨ Fonctionnalités

- 🎨 **Coloration syntaxique** complète (mots-clés, types, chaînes, commentaires, opérateurs)
- 🔴 **Erreurs en direct** — le vérificateur d'AT# souligne les fautes de syntaxe, les
  variables non déclarées, les types incompatibles, etc. pendant que vous tapez
- 💡 **Autocomplétion** — mots-clés, types, fonctions prédéfinies, variables et fonctions de votre fichier
- 🖱️ **Survol** — passez la souris sur une variable pour voir son type
- ▶️ **Exécution en un raccourci** — `Ctrl+F5` (ou `Cmd+F5` sur macOS) lance le fichier `.algo`
  courant dans un terminal
- ✅ **Vérification seule** — `Ctrl+Shift+P` → _AT# : Vérifier sans exécuter_
- 🌐 **Transpilation** _(à venir)_ — convertir votre algorithme en C ou Python
- 🐞 **Débogage pas-à-pas** _(à venir)_ — points d'arrêt et inspection des variables

## 📦 Prérequis

L'extension a besoin du binaire **`atsharp`** pour exécuter les fichiers `.algo`.
L'extension le détecte automatiquement s'il est dans `bin/` ou dans le `PATH`.

### Installer `atsharp`

**Linux / macOS (une ligne)** :

```bash
curl --proto '=https' --tlsv1.2 -LsSf https://github.com/Bacem-Abidi/algo-interpreter/releases/latest/download/atsharp-installer.sh | sh
```

**Windows (PowerShell)** :

```powershell
powershell -c "irm https://github.com/Bacem-Abidi/algo-interpreter/releases/latest/download/atsharp-installer.ps1 | iex"
```

**Depuis les sources** (Rust 1.70+) :

```bash
git clone https://github.com/Bacem-Abidi/algo-interpreter
cd algo-interpreter
cargo install --path .
```

Vérifiez l'installation :

```bash
atsharp --version
# atsharp 1.0.0
```

## 🚀 Démarrage rapide

1. Créez un fichier `bonjour.algo` :

   ```algo
   ALGORITHME Bonjour
   VARIABLE
       nom : Chaîne
   DEBUT
       ECRIRE("Quel est ton nom ? ")
       LIRE(nom)
       ECRIRE("Bonjour ", nom)
   FIN
   ```

2. Appuyez sur **`Ctrl+F5`** (macOS : **`Cmd+F5`**) ou **`Ctrl+Shift+P` → _AT# : Exécuter le fichier courant_**.

3. Un terminal s'ouvre, votre programme s'exécute, vous pouvez taper une réponse.

## ⌨️ Raccourcis

| Raccourci                | Action                      |
| ------------------------ | --------------------------- |
| `Ctrl+F5` / `Cmd+F5`     | Exécuter le fichier courant |
| `Ctrl+Espace`            | Autocomplétion              |
| `F12`                    | Aller à la définition       |
| `Ctrl+Shift+P` → **AT#** | Toutes les commandes AT#    |

## ⚙️ Configuration

Ouvrez `Fichier → Préférences → Paramètres` (`Ctrl+,`) et filtrez par **AT#** :

| Paramètre      | Type   | Défaut    | Description                                                                            |
| -------------- | ------ | --------- | -------------------------------------------------------------------------------------- |
| `atsharp.path` | string | `atsharp` | Chemin vers le binaire `atsharp`. Laissez vide pour utiliser la détection automatique. |

Exemple de `settings.json` :

```json
{
  "atsharp.path": "/home/user/.cargo/bin/atsharp"
}
```

## 📝 À propos du langage

**AT#** accepte le pseudo-code exact des cahiers et des sujets de bac :

| Le cours écrit              | AT# accepte                             |
| --------------------------- | --------------------------------------- |
| `Début` / `DEBUT` / `debut` | ✅ insensible à la casse et aux accents |
| `←` ou `<-`                 | ✅ les deux flèches                     |
| `VARIABLE` / `VARIABLES`    | ✅ singulier ou pluriel                 |
| `3.14` ou `3,14`            | ✅ point ou virgule décimale            |
| `'A'` ou `"A"`              | ✅ apostrophes ou guillemets            |
| `//`, `/* */`, `{ }`        | ✅ trois styles de commentaires         |
| `FIN NomAlgorithme`         | ✅ nom final optionnel                  |

**Référence complète** : [github.com/Bacem-Abidi/algo-interpreter](https://github.com/Bacem-Abidi/algo-interpreter#référence-du-langage)

## 🐛 Problèmes connus

- **Le débogage (F5)** n'est pas encore disponible. Utilisez **Ctrl+F5** pour exécuter.
  Le débogueur pas-à-pas arrivera dans une prochaine version.
- **La transpilation** vers C/Python est en cours d'implémentation.
- Les **fonctions prédéfinies** dans l'autocomplétion ne montrent pas encore leur signature complète
  (survolez le nom d'une fonction pour l'instant).

## 🤝 Contribuer

Ce projet est ouvert aux contributions. Le code source est sur
[github.com/Bacem-Abidi/algo-interpreter](https://github.com/Bacem-Abidi/algo-interpreter).

Les retours des enseignants et des étudiants sont particulièrement bienvenus — n'hésitez pas à
ouvrir une issue pour signaler un bug ou proposer une amélioration.

## 📄 Licence

MIT — voir [LICENSE](LICENSE). Libre d'utilisation pédagogique, commerciale et dérivée.

---

**AT#** est un projet open source. Si vous l'utilisez pour enseigner, faites-le savoir —
c'est toujours agréable de voir à qui ça sert. 🎓
