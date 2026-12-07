# Gestion d'élèves - Projet DevOps

Petite API Node.js / Express de gestion d'eleves, utilisee pour le projet
"Introduction au DevOps" (pipelines CI/CD avec Git, Jenkins et Docker).

## Lancer en local

```
npm install
npm test
npm start
```

Puis ouvrir http://localhost:3000 (page web) ou http://localhost:3000/health

## Routes

| Methode | Route              | Role                       |
|---------|--------------------|----------------------------|
| GET     | /                  | page web (front HTML/CSS)  |
| GET     | /health            | etat de l'API (smoke test) |
| GET     | /api/eleves        | liste des eleves           |
| GET     | /api/eleves/:id    | un eleve                   |
| POST    | /api/eleves        | ajouter un eleve           |

Test de la démo en direct.
