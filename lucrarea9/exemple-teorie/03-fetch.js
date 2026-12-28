const lista = document.querySelector("#lista");
const stare = document.querySelector("#stare");

async function incarca() {
    stare.textContent = "Se încarcă…";
    const raspuns = await fetch("data/produse.json");   // 1. cerere către fișier
    const produse = await raspuns.json();               // 2. text JSON → tablou de obiecte
    stare.textContent = "";
    lista.innerHTML = produse.map((p) => `
        <div class="card"><h3>${p.nume}</h3><p>${p.pret} lei · ${p.categorie}</p></div>`).join("");
}

incarca();
