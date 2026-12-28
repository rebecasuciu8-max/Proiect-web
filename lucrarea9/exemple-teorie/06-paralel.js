const lista = document.querySelector("#lista");
const stare = document.querySelector("#stare");

async function citesteJson(adresa) {
    const raspuns = await fetch(adresa);
    if (!raspuns.ok) {
        throw new Error(`${adresa}: serverul a răspuns ${raspuns.status}`);
    }
    return raspuns.json();
}

async function porneste() {
    stare.textContent = "Se încarcă…";
    try {
        // cele două cereri pornesc ÎMPREUNĂ; așteptăm până sosesc amândouă
        const [produse, recenzii] = await Promise.all([
            citesteJson("data/produse.json"),
            citesteJson("data/recenzii.json"),
        ]);
        stare.textContent = "";
        lista.innerHTML = produse.map((p) => {
            const note = recenzii.filter((r) => r.produs === p.id).map((r) => r.nota);
            const medie = note.length === 0 ? "—" : (note.reduce((s, n) => s + n, 0) / note.length).toFixed(1);
            return `<div class="card"><h3>${p.nume}</h3><p>Nota medie: ${medie} (${note.length} recenzii)</p></div>`;
        }).join("");
    } catch (eroare) {
        stare.className = "eroare-msg";
        stare.textContent = "Nu am putut încărca datele.";
    }
}

porneste();
