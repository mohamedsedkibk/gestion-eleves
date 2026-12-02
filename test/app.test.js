// Tests unitaires (lances par "npm test")
const test = require("node:test");
const assert = require("node:assert");
const app = require("../src/app");

// Demarre l'API sur un port libre, lance le test, puis l'arrete
async function avecServeur(fn) {
  const server = app.listen(0);
  const port = server.address().port;
  try {
    await fn(`http://localhost:${port}`);
  } finally {
    server.close();
  }
}

test("GET /health repond UP", async () => {
  await avecServeur(async (url) => {
    const res = await fetch(`${url}/health`);
    assert.strictEqual(res.status, 200);
    const body = await res.json();
    assert.strictEqual(body.status, "UP");
  });
});

test("GET /api/eleves renvoie une liste", async () => {
  await avecServeur(async (url) => {
    const res = await fetch(`${url}/api/eleves`);
    assert.strictEqual(res.status, 200);
    const body = await res.json();
    assert.ok(Array.isArray(body));
  });
});

test("POST /api/eleves sans nom renvoie 400", async () => {
  await avecServeur(async (url) => {
    const res = await fetch(`${url}/api/eleves`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prenom: "Ali" }),
    });
    assert.strictEqual(res.status, 400);
  });
});

test("GET / renvoie la page web", async () => {
  await avecServeur(async (url) => {
    const res = await fetch(`${url}/`);
    assert.strictEqual(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes("Gestion d'élèves"));
  });
});
