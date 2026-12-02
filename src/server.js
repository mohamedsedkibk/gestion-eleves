// Point d'entree : demarre le serveur HTTP
const app = require("./app");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Gestion d'eleves demarree sur le port ${PORT}`);
});
