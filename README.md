# MCP Deno/Hono Boilerplate

Ce projet est une boilerplate pour un serveur MCP (Minecraft Protocol) développé avec Deno et le framework Hono. Il est conçu pour être scalable et bien structuré, offrant une base solide pour de futurs développements.

## Technologies utilisées

- **Deno**: Un runtime JavaScript, TypeScript, et WebAssembly sécurisé par défaut.
- **Hono**: Un framework web rapide, léger et moderne pour les Edge Runtimes et Node.js.

## Structure du projet

Le projet est organisé de manière modulaire, avec des dossiers dédiés pour les routes, les utilitaires, les gestionnaires de prompts, de ressources et d'outils.

## Démarrage

Pour lancer le serveur, assurez-vous d'avoir Deno installé, puis exécutez :

```bash
deno run --allow-net --allow-read --allow-env main.ts
```

## Tests

Pour exécuter les tests :

```bash
deno test --allow-net --allow-read --allow-env
```
