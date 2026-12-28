// Exercițiul 5 — Produse și recenzii (două fișiere, Promise.all)
const stare = document.querySelector("#stare");
const container = document.querySelector("#produse");
const sortare = document.querySelector("#sortare");
let produseCalculate = [];

async function citesteJson(adresa) {
    const raspuns = await fetch(adresa);
    if (!raspuns.ok) throw new Error(`${adresa}: serverul a răspuns ${raspuns.status}`);
    return raspuns.json();
}

function afiseazaProduse() {
    const criteriu = sortare.value;
    const lista = [...produseCalculate];
    if (criteriu === "nume") {
        lista.sort((a, b) => a.nume.localeCompare(b.nume, "ro"));
    } else if (criteriu === "pret") {
        lista.sort((a, b) => a.pret - b.pret);
    } else {
        lista.sort((a, b) => {
            if (a.medie === null) return 1;
            if (b.medie === null) return -1;
            return b.medie - a.medie;
        });
    }
    container.innerHTML = lista.map((produs) => {
        const nota = produs.medie === null ? "—" : produs.medie.toFixed(1).replace(".", ",");
        const nrRecenzii = produs.nr === 1 ? "1 recenzie" : `${produs.nr} recenzii`;
        const textNota = produs.medie === null ? "Fără recenzii" : `★ ${nota} (${nrRecenzii})`;
        return `<article class="produs"><h2>${produs.nume}</h2>
            <p>${produs.pret} lei</p><p>${textNota}</p></article>`;
    }).join("");
}

async function porneste() {
    stare.textContent = "Se încarcă…";
    stare.className = "stare incarcare";
    try {
        const [produse, recenzii] = await Promise.all([
            citesteJson("data/produse.json"),
            citesteJson("data/recenzii.json"),
        ]);
        produseCalculate = produse.map((produs) => {
            const note = recenzii.filter((recenzie) => recenzie.produs === produs.id)
                .map((recenzie) => recenzie.nota);
            const medie = note.length
                ? note.reduce((total, nota) => total + nota, 0) / note.length
                : null;
            return { ...produs, medie, nr: note.length };
        });
        stare.textContent = "";
        stare.className = "stare";
        afiseazaProduse();
    } catch (eroare) {
        console.error("Nu s-au putut încărca produsele și recenziile:", eroare);
        stare.textContent = "Nu am putut încărca produsele și recenziile.";
        stare.className = "stare eroare";
        container.innerHTML = "";
    }
}
sortare.addEventListener("change", afiseazaProduse);
porneste();
