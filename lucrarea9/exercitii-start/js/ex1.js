// Exercițiul 1 — Studenții grupei (fetch + JSON)
const stare = document.querySelector("#stare");
const corpTabel = document.querySelector("#corp-tabel");
const sumar = document.querySelector("#sumar");

async function incarcaStudenti() {
    stare.textContent = "Se încarcă…";
    stare.className = "stare incarcare";
    corpTabel.innerHTML = "";
    sumar.textContent = "";
    try {
        const raspuns = await fetch("data/studenti.json");
        if (!raspuns.ok) {
            throw new Error(`Serverul a răspuns ${raspuns.status}`);
        }
        const studenti = await raspuns.json();
        const ordonati = [...studenti].sort((a, b) => b.medie - a.medie);
        corpTabel.innerHTML = ordonati.map((student) => `
            <tr class="${student.medie >= 9.5 ? "bursa" : ""}">
                <td>${student.nume}</td>
                <td>${student.grupa}</td>
                <td class="num">${student.medie.toFixed(2)}</td>
            </tr>`).join("");
        const media = studenti.length
            ? studenti.reduce((total, student) => total + student.medie, 0) / studenti.length
            : 0;
        sumar.textContent = `${studenti.length} studenți, media grupei: ${media.toFixed(2)}`;
        stare.textContent = "";
        stare.className = "stare";
    } catch (eroare) {
        console.error("Nu s-a putut încărca lista:", eroare);
        stare.textContent = "Nu am putut încărca lista.";
        stare.className = "stare eroare";
    }
}
incarcaStudenti();
