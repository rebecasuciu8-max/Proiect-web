// Exercițiul 2 — Adăpostul, din JSON
const numeSpecii = { caine: "Câine", pisica: "Pisică", iepure: "Iepure" };
const animaleContainer = document.querySelector("#animale");
const stare = document.querySelector("#stare");
const total = document.querySelector("#total");
const cauta = document.querySelector("#cauta");
const butonReincearca = document.querySelector("#reincearca");
const butoaneFiltru = document.querySelectorAll(".filtru");
let animale = [];
let specieAleasa = "toate";

function creeazaCard(animal) {
    const ani = animal.varsta === 1 ? "1 an" : `${animal.varsta} ani`;
    const insigna = animal.adoptat
        ? `<span class="insigna adoptat">Adoptat</span>`
        : `<span class="insigna">Disponibil</span>`;
    return `
        <article class="animal ${animal.specie}">
            <div class="initiala">${animal.nume[0]}</div>
            <h2>${animal.nume}</h2>
            <p>${numeSpecii[animal.specie]} · ${ani}</p>
            ${insigna}
        </article>`;
}

function aplicaFiltrele() {
    const text = cauta.value.trim().toLocaleLowerCase("ro");
    const rezultat = animale.filter((animal) => {
        const specieOk = specieAleasa === "toate" || animal.specie === specieAleasa;
        const numeOk = animal.nume.toLocaleLowerCase("ro").includes(text);
        return specieOk && numeOk;
    });
    animaleContainer.innerHTML = rezultat.length
        ? rezultat.map(creeazaCard).join("")
        : `<p class="mesaj-gol">Nu există animale care să corespundă filtrului.</p>`;
    total.textContent = `${rezultat.length} animale afișate`;
}

async function incarcaAnimale() {
    stare.textContent = "Se încarcă…";
    stare.className = "stare incarcare";
    butonReincearca.hidden = true;
    try {
        const raspuns = await fetch("data/animale.json");
        if (!raspuns.ok) throw new Error(`Serverul a răspuns ${raspuns.status}`);
        animale = await raspuns.json();
        stare.textContent = "";
        stare.className = "stare";
        aplicaFiltrele();
    } catch (eroare) {
        console.error("Animalele nu s-au încărcat:", eroare);
        stare.textContent = "Nu am putut încărca animalele. Verifică conexiunea și încearcă din nou.";
        stare.className = "stare eroare";
        animaleContainer.innerHTML = "";
        total.textContent = "";
        butonReincearca.hidden = false;
    }
}

for (const buton of butoaneFiltru) {
    buton.addEventListener("click", () => {
        specieAleasa = buton.dataset.specie;
        for (const element of butoaneFiltru) {
            element.classList.toggle("activ", element === buton);
        }
        aplicaFiltrele();
    });
}
cauta.addEventListener("input", aplicaFiltrele);
butonReincearca.addEventListener("click", incarcaAnimale);
incarcaAnimale();
