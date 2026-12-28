// Exercițiul 4 — Ce a mers prost?
const stare = document.querySelector("#stare");

async function citeste(adresa) {
    const raspuns = await fetch(adresa);
    if (!raspuns.ok) {
        const eroare = new Error("Eroare HTTP");
        eroare.status = raspuns.status;
        throw eroare;
    }
    return raspuns.json();
}

for (const buton of document.querySelectorAll("button[data-fisier]")) {
    buton.addEventListener("click", async () => {
        stare.textContent = "Se încarcă…";
        stare.className = "stare incarcare";
        try {
            const date = await citeste(buton.dataset.fisier);
            const numar = Array.isArray(date) ? date.length : Object.keys(date).length;
            stare.textContent = `Am citit ${numar} elemente.`;
            stare.className = "stare ok";
        } catch (eroare) {
            console.error("Eroare la citirea fișierului:", eroare);
            if (eroare.status === 404) {
                stare.textContent = "Fișierul nu există (404).";
            } else if (eroare.status) {
                stare.textContent = `Serverul a răspuns ${eroare.status}.`;
            } else if (eroare.name === "SyntaxError") {
                stare.textContent = "Fișierul există, dar nu este JSON valid.";
            } else {
                stare.textContent = "Nu pot ajunge la server. Verifică conexiunea.";
            }
            stare.className = "stare eroare";
        }
    });
}
