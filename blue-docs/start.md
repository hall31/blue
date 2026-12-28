# Écrire son premier programme en Blue

Blue by Cybernecs reprend la syntaxe et les règles de typage de [Blood](https://github.com/anomalyco/blood). Les fichiers source Blue portent l’extension `.blue`.

## Préparer le terminal

Installez Python 3.9 ou supérieur, Clang 16 ou supérieur, LLD et le [compilateur Blood](https://github.com/anomalyco/blood#readme) et vérifiez que la commande `blood` est accessible. Cette version de Blue utilise ce compilateur pour exécuter vos programmes.

```sh
blood --version
git clone https://github.com/hall31/blue.git
cd blue
```

## Exécuter un exemple

Ouvrez `examples/hello.blue`. La fonction `main` est le point d’entrée du programme.

[Voir le programme complet](../examples/hello.blue)

Depuis la racine du dépôt, lancez le programme avec la commande suivante.

```sh
./blue run examples/hello.blue
```

Modifiez le message entre guillemets, enregistrez le fichier et relancez la commande pour voir le résultat.

## Explorer le langage

- [Syntaxe](../docs/guide/language.md) — définir des données et écrire des fonctions.
- [Mémoire](../docs/guide/ownership.md) — choisir entre emprunt, copie et transfert.
- [Effets et erreurs](../docs/guide/effects.md) — déclarer les services utilisés par une fonction et traiter les échecs.
- [Tests](../docs/guide/testing.md) — vérifier le comportement du programme.
