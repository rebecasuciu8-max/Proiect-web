// =========================================================
//  Cafeneaua Aroma — logica site-ului (Lucrarea 8)
//  Același fișier rulează pe toate paginile; fiecare parte
//  verifică întâi dacă elementele ei există pe pagina curentă.
// =========================================================

// ===== 1. Funcții din Lucrarea 6 ===== //
function formatPret(valoare) {
    return `${valoare} lei`;
}

function esteDeschis(ziua, ora) {
    const esteWeekend = ziua === 0 || ziua === 6;
    let deschide = program.deschidere;
    let inchide = program.inchidere;
    if (esteWeekend) {
        deschide = program.deschidereWeekend;
        inchide = program.inchidereWeekend;
    }
    return ora >= deschide && ora < inchide;
}

// ===== 2. Meniul pe telefon ===== //
const butonMeniu = document.querySelector(".meniu-buton");
const navigare = document.querySelector("#navigare");

if (butonMeniu && navigare) {
butonMeniu.addEventListener("click", () => {
    const deschis = navigare.classList.toggle("deschis");   // adaugă sau scoate clasa
    butonMeniu.setAttribute("aria-expanded", deschis);       // anunțăm cititoarele de ecran
    butonMeniu.textContent = deschis ? "✕ Închide" : "☰ Meniu";
});
}

// ===== 3. Anul curent în subsol ===== //
const an = document.querySelector("#an");
if (an) an.textContent = new Date().getFullYear();

// ===== 4. Pagina principală: deschis sau închis acum ===== //
const stare = document.querySelector("#stare");
if (stare) {
    const acum = new Date();
    if (esteDeschis(acum.getDay(), acum.getHours())) {
        stare.textContent = "Suntem deschiși acum — vă așteptăm!";
        stare.classList.add("stare-deschis");
    } else {
        stare.textContent = "Acum suntem închiși. Programul este mai jos.";
        stare.classList.add("stare-inchis");
    }
}

// ===== 5. Memoria browserului (localStorage) ===== //
// localStorage păstrează doar TEXT, deci convertim cu JSON.stringify / JSON.parse.
function citeste(cheie, valoareImplicita) {
    try {
        const text = localStorage.getItem(cheie);
        return text === null ? valoareImplicita : JSON.parse(text);
    } catch (eroare) {
        return valoareImplicita;      // date stricate sau localStorage blocat
    }
}

function salveaza(cheie, valoare) {
    try {
        localStorage.setItem(cheie, JSON.stringify(valoare));
    } catch (eroare) {
        console.warn("Nu s-a putut salva:", eroare.message);
    }
}

// ===== 6. Produsele favorite ===== //
let favorite = citeste("aroma-favorite", []);       // tablou de id-uri, ex. [2, 5]

function esteFavorit(id) {
    return favorite.includes(id);
}

function comutaFavorit(id) {
    if (esteFavorit(id)) {
        favorite = favorite.filter((x) => x !== id);   // îl scoatem
    } else {
        favorite.push(id);                              // îl adăugăm
    }
    salveaza("aroma-favorite", favorite);
}

// ===== 7. Pagina de meniu: un card pentru un produs ===== //
function creeazaCard(produs) {
    const eticheta = produs.nou ? `<span class="eticheta">Nou</span>` : "";
    const actiune = produs.disponibil
        ? `<a href="contact.html" class="buton">Rezervă o masă</a>`
        : `<p class="indisponibil-text">Momentan indisponibil</p>`;
    const fav = esteFavorit(produs.id);
    return `
        <article class="card produs ${produs.disponibil ? "" : "indisponibil"}">
            ${eticheta}
            <button type="button" class="favorit ${fav ? "activ" : ""}" data-id="${produs.id}"
                    aria-pressed="${fav}" aria-label="Favorit: ${produs.nume}">${fav ? "♥" : "♡"}</button>
            <img src="${produs.imagine}" alt="${produs.alt}" width="400" height="300" loading="lazy">
            <h3>${produs.nume}</h3>
            <p>${produs.descriere}</p>
            <p class="pret">${formatPret(produs.pret)}</p>
            ${actiune}
        </article>`;
}

// ===== 8. Pagina de meniu: produsele vin din data/produse.json ===== //
const listaProduse = document.querySelector("#lista-produse");
const numarRezultate = document.querySelector("#numar-rezultate");
const campCautare = document.querySelector("#cautare");
const nrFavorite = document.querySelector("#nr-favorite");
const stareLista = document.querySelector("#stare-lista");
const butonReincearca = document.querySelector("#reincearca");
let categorieAleasa = citeste("aroma-categorie", "toate");
let produse = [];

function afiseazaProduse(lista) {
    if (!listaProduse) return;
    if (lista.length === 0) {
        listaProduse.innerHTML = `<p class="mesaj-gol">Niciun produs nu se potrivește căutării.</p>`;
    } else {
        listaProduse.innerHTML = lista.map(creeazaCard).join("");
    }
    if (numarRezultate) numarRezultate.textContent = `${lista.length} produse afișate`;
    if (nrFavorite) nrFavorite.textContent = favorite.length;
}

function aplicaFiltrele() {
    if (!campCautare) return;
    const text = campCautare.value.trim().toLowerCase();
    const rezultat = produse.filter((p) => {
        let categorieOk = categorieAleasa === "toate" || p.categorie === categorieAleasa;
        if (categorieAleasa === "favorite") categorieOk = esteFavorit(p.id);
        return categorieOk && p.nume.toLowerCase().includes(text);
    });
    afiseazaProduse(rezultat);
}

async function incarcaProduse() {
    if (!stareLista) return;
    stareLista.textContent = "Se încarcă meniul…";
    stareLista.className = "stare-lista incarcare";
    if (butonReincearca) butonReincearca.hidden = true;
    try {
        const raspuns = await fetch("data/produse.json");
        if (!raspuns.ok) throw new Error(`Serverul a răspuns ${raspuns.status}`);
        produse = await raspuns.json();
        stareLista.textContent = "";
        stareLista.className = "stare-lista";
        aplicaFiltrele();
    } catch (eroare) {
        console.error("Meniul nu s-a încărcat:", eroare);
        stareLista.textContent = "Nu am putut încărca meniul. Verifică conexiunea la internet și încearcă din nou.";
        stareLista.className = "stare-lista eroare-lista";
        if (listaProduse) listaProduse.innerHTML = "";
        if (butonReincearca) butonReincearca.hidden = false;
    }
}

if (listaProduse) {
    const butoaneFiltru = document.querySelectorAll(".filtru");
    function marcheazaFiltrul() {
        for (const b of butoaneFiltru) {
            b.classList.toggle("activ", b.dataset.categorie === categorieAleasa);
        }
    }
    for (const buton of butoaneFiltru) {
        buton.addEventListener("click", () => {
            categorieAleasa = buton.dataset.categorie;
            salveaza("aroma-categorie", categorieAleasa);
            marcheazaFiltrul();
            aplicaFiltrele();
        });
    }
    campCautare.addEventListener("input", aplicaFiltrele);
    listaProduse.addEventListener("click", (eveniment) => {
        const buton = eveniment.target.closest(".favorit");
        if (!buton) return;
        comutaFavorit(Number(buton.dataset.id));
        aplicaFiltrele();
    });
    if (butonReincearca) butonReincearca.addEventListener("click", incarcaProduse);
    marcheazaFiltrul();
    incarcaProduse();
}

// ===== 12. Pagina principală: vremea de azi, de pe internet (API) ===== //
const vreme = document.querySelector("#vreme");
const COD_VREME = {
    0: "cer senin", 1: "aproape senin", 2: "parțial noros", 3: "înnorat",
    45: "ceață", 48: "ceață", 51: "burniță", 53: "burniță", 55: "burniță deasă",
    61: "ploaie slabă", 63: "ploaie", 65: "ploaie puternică",
    71: "ninsoare slabă", 73: "ninsoare", 75: "ninsoare puternică",
    80: "averse", 81: "averse", 82: "averse puternice", 95: "furtună",
};
async function incarcaVremea() {
    const parametri = new URLSearchParams({
        latitude: 47.05,
        longitude: 21.93,
        current: "temperature_2m,weather_code,wind_speed_10m",
        timezone: "Europe/Bucharest",
    });
    try {
        const raspuns = await fetch(`https://api.open-meteo.com/v1/forecast?${parametri}`);
        if (!raspuns.ok) throw new Error(`Serverul a răspuns ${raspuns.status}`);
        const date = await raspuns.json();
        const acum = date.current;
        const descriere = COD_VREME[acum.weather_code] || "vreme schimbătoare";
        vreme.textContent = `Acum în Oradea: ${Math.round(acum.temperature_2m)} °C, ${descriere}, vânt ${Math.round(acum.wind_speed_10m)} km/h.`;
    } catch (eroare) {
        console.warn("Vremea nu s-a încărcat:", eroare);
        vreme.textContent = "";
    }
}
if (vreme) incarcaVremea();

// ===== 9. Pagina de contact: câte caractere mai sunt ===== //
const mesaj = document.querySelector("#mesaj");
const contor = document.querySelector("#contor");
if (mesaj) {
    mesaj.addEventListener("input", () => {
        const scrise = mesaj.value.length;
        contor.textContent = `${scrise} / 500 caractere`;
        contor.classList.toggle("aproape-plin", scrise > 450);
    });
}

// ===== 10. Pagina de contact: validarea formularului ===== //
// Fiecare regulă primește valoarea câmpului și întoarce mesajul de eroare ("" dacă e în regulă).
const reguli = {
    nume: (v) => v.trim().length < 3 ? "Scrie numele complet (minimum 3 litere)." : "",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Scrie o adresă de e-mail validă, de exemplu ana@exemplu.ro.",
    telefon: (v) => v === "" || /^07[0-9]{8}$/.test(v) ? "" : "Telefonul are 10 cifre și începe cu 07.",
    data: (v) => {
        if (v === "") {
            return "Alege data rezervării.";
        }
        const azi = new Date().toISOString().slice(0, 10);     // „2026-10-12”
        return v < azi ? "Data nu poate fi în trecut." : "";
    },
    ora: (v) => v === "" ? "Alege ora." : (v < "08:00" || v > "19:00" ? "Rezervăm între 08:00 și 19:00." : ""),
    persoane: (v) => {
        const n = Number(v);
        return Number.isInteger(n) && n >= 1 && n <= 12 ? "" : "Alege între 1 și 12 persoane.";
    },
};

const formular = document.querySelector("#form-rezervare");

function valideazaCamp(nume) {
    const camp = formular.elements[nume];
    const eroare = reguli[nume](camp.value);
    document.querySelector(`#eroare-${nume}`).textContent = eroare;
    camp.classList.toggle("invalid", eroare !== "");
    camp.setAttribute("aria-invalid", eroare !== "");
    return eroare === "";
}

if (formular) {
    for (const nume of Object.keys(reguli)) {
        formular.elements[nume].addEventListener("blur", () => valideazaCamp(nume));   // la ieșirea din câmp
        formular.elements[nume].addEventListener("input", () => {
            if (formular.elements[nume].classList.contains("invalid")) {
                valideazaCamp(nume);                // după o eroare, verificăm la fiecare literă
            }
        });
    }
}

// ===== 11. Pagina de contact: salvarea rezervărilor ===== //
const listaRezervari = document.querySelector("#lista-rezervari");
const faraRezervari = document.querySelector("#fara-rezervari");
const rezumatErori = document.querySelector("#rezumat-erori");
let rezervari = citeste("aroma-rezervari", []);

function formateazaData(data) {
    return new Date(data).toLocaleDateString("ro-RO", { weekday: "long", day: "numeric", month: "long" });
}

function afiseazaRezervari() {
    faraRezervari.hidden = rezervari.length > 0;
    listaRezervari.innerHTML = rezervari.map((r) => `
        <li class="rezervare">
            <div>
                <strong>${formateazaData(r.data)}, ora ${r.ora}</strong>
                <span>${r.persoane} persoane · ${r.nume}</span>
            </div>
            <button type="button" class="sterge" data-id="${r.id}">Anulează</button>
        </li>`).join("");
}

if (formular) {
    formular.addEventListener("submit", (eveniment) => {
        eveniment.preventDefault();                  // oprim trimiterea implicită a paginii
        const gresite = Object.keys(reguli).filter((nume) => !valideazaCamp(nume));
        if (gresite.length > 0) {
            rezumatErori.textContent = `Mai sunt ${gresite.length} câmpuri de corectat.`;
            formular.elements[gresite[0]].focus();   // mutăm cursorul pe prima greșeală
            return;
        }
        rezervari.push({
            id: Date.now(),
            nume: formular.elements.nume.value.trim(),
            data: formular.elements.data.value,
            ora: formular.elements.ora.value,
            persoane: Number(formular.elements.persoane.value),
        });
        rezervari.sort((a, b) => (a.data + a.ora).localeCompare(b.data + b.ora));
        salveaza("aroma-rezervari", rezervari);
        rezumatErori.textContent = "Rezervarea a fost salvată. Mulțumim!";
        formular.reset();
        for (const nume of Object.keys(reguli)) {
            formular.elements[nume].classList.remove("invalid");
        }
        afiseazaRezervari();
    });

    listaRezervari.addEventListener("click", (eveniment) => {
        const buton = eveniment.target.closest(".sterge");
        if (!buton) {
            return;
        }
        rezervari = rezervari.filter((r) => r.id !== Number(buton.dataset.id));
        salveaza("aroma-rezervari", rezervari);
        afiseazaRezervari();
    });

    afiseazaRezervari();
}
