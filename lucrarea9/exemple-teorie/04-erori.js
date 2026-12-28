const rezultat = document.querySelector("#rezultat");

async function citesteFisier(adresa) {
    rezultat.className = "stare";
    rezultat.textContent = "Se încarcă…";
    try {
        const raspuns = await fetch(adresa);
        if (!raspuns.ok) {                                   // 404, 500… fetch NU dă eroare singur
            throw new Error(`Serverul a răspuns ${raspuns.status}`);
        }
        const date = await raspuns.json();                   // dă eroare dacă textul nu e JSON valid
        rezultat.textContent = `Am citit ${date.length} produse.`;
    } catch (eroare) {
        rezultat.className = "eroare-msg";
        rezultat.textContent = `Nu a mers: ${eroare.message}`;
    }
}

for (const buton of document.querySelectorAll("button")) {
    buton.addEventListener("click", () => citesteFisier(buton.dataset.fisier));
}
