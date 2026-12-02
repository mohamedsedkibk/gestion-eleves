// Application Express : toutes les routes de l'API
const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());

// Front : la page web (HTML, CSS, JS) du dossier public/
app.use(express.static(path.join(__dirname, "..", "public")));

// Donnees de demonstration (en memoire)
const eleves = [
  { id: 1, nom: "Ben Ali", prenom: "Sami", classe: "CM1" },
  { id: 2, nom: "Trabelsi", prenom: "Amira", classe: "CM2" },
];

// Route de sante : utilisee par le smoke test
app.get("/health", (req, res) => {
  res.json({ status: "UP", version: process.env.APP_VERSION || "dev" });
});

// Liste de tous les eleves
app.get("/api/eleves", (req, res) => {
  res.json(eleves);
});

// Un eleve par son id
app.get("/api/eleves/:id", (req, res) => {
  const eleve = eleves.find((e) => e.id === Number(req.params.id));
  if (!eleve) {
    return res.status(404).json({ erreur: "Eleve introuvable" });
  }
  res.json(eleve);
});

// Ajouter un eleve
app.post("/api/eleves", (req, res) => {
  const { nom, prenom, classe } = req.body || {};
  if (!nom || !prenom) {
    return res.status(400).json({ erreur: "nom et prenom sont obligatoires" });
  }
  const nouvel = { id: eleves.length + 1, nom, prenom, classe: classe || "" };
  eleves.push(nouvel);
  res.status(201).json(nouvel);
});

module.exports = app;
