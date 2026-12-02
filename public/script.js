// Relie la page web a l'API (meme serveur Express)

// Couleurs de crayon pour les classes (meme classe = meme couleur)
const COULEURS = ["#ffd6a5", "#caffbf", "#bde0fe", "#ffc6ff", "#fdffb6", "#d0f4de"];

function couleurDeClasse(classe) {
  let somme = 0;
  for (const c of classe) somme += c.charCodeAt(0);
  return COULEURS[somme % COULEURS.length];
}

// Affiche la version de l'application (venant de /health)
async function chargerVersion() {
  try {
    const res = await fetch("/health");
    const data = await res.json();
   document.getElementById("version").textContent =
  data.version === "dev" ? "dev" : "v" + data.version;
  } catch {
    document.getElementById("version").textContent = "hors ligne";
  }
}

// Remplit le tableau avec la liste des eleves
async function chargerEleves(idNouveau) {
  const res = await fetch("/api/eleves");
  const eleves = await res.json();
  const liste = document.getElementById("liste");
  liste.innerHTML = "";

  for (const e of eleves) {
    const ligne = document.createElement("tr");
    if (e.id === idNouveau) ligne.className = "nouveau";

    for (const valeur of [e.id, e.nom, e.prenom]) {
      const cellule = document.createElement("td");
      cellule.textContent = valeur;
      ligne.appendChild(cellule);
    }

    const celluleClasse = document.createElement("td");
    if (e.classe) {
      const pastille = document.createElement("span");
      pastille.className = "classe";
      pastille.textContent = e.classe;
      pastille.style.background = couleurDeClasse(e.classe);
      celluleClasse.appendChild(pastille);
    }
    ligne.appendChild(celluleClasse);
    liste.appendChild(ligne);
  }

  // Effectif affiche sur le tableau noir
  const classes = new Set(eleves.map((e) => e.classe).filter(Boolean));
  const nb = eleves.length;
  document.getElementById("effectif").textContent =
    `${nb} élève${nb > 1 ? "s" : ""} inscrit${nb > 1 ? "s" : ""} dans ${classes.size} classe${classes.size > 1 ? "s" : ""}`;
  document.getElementById("vide").hidden = nb > 0;
}

// Envoie le formulaire a l'API pour inscrire un eleve
document.getElementById("formulaire").addEventListener("submit", async (evt) => {
  evt.preventDefault();
  const message = document.getElementById("message");
  const nom = document.getElementById("nom");
  const prenom = document.getElementById("prenom");

  nom.setAttribute("aria-invalid", String(!nom.value.trim()));
  prenom.setAttribute("aria-invalid", String(!prenom.value.trim()));

  const res = await fetch("/api/eleves", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nom: nom.value.trim(),
      prenom: prenom.value.trim(),
      classe: document.getElementById("classe").value.trim(),
    }),
  });

  if (res.ok) {
    const eleve = await res.json();
    message.textContent = `${eleve.prenom} ${eleve.nom} est inscrit.`;
    message.className = "ok";
    evt.target.reset();
    nom.removeAttribute("aria-invalid");
    prenom.removeAttribute("aria-invalid");
    chargerEleves(eleve.id);
  } else {
    message.textContent = "Le nom et le prénom sont obligatoires.";
    message.className = "erreur";
  }
});

chargerVersion();
chargerEleves();
