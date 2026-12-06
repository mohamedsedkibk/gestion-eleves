// Smoke test : verifie que l'application dans Docker repond
// Usage : node scripts/smoke.js http://localhost:8085
const fs = require("fs");
const url = process.argv[2] || "http://localhost:3000"
async function tester(route) {
    try {
        const res = await fetch(url + route);
        return res.status === 200 ? "PASSED" : "FAILED"
    }
    catch {
        return "FAILED"
    }
}
async function main(){
    const health=await tester("/health");
    const eleves=await tester("/api/eleves");
    const resultat= health ==="PASSED" && eleves ==="PASSED" ? "PASSED": "FAILED";
    const texte= `/health :${health}\n/api/eleves: ${eleves}\nRESULTAT: ${resultat}`;
    console.log(texte);
    fs.mkdirSync("artifacts", { recursive: true });
    fs.writeFileSync("artifacts/smoke-result.txt",texte);
    process.exitCode = resultat === "PASSED" ? 0 : 1;
}
main()
